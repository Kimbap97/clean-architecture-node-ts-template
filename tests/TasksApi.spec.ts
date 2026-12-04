import { createServer, type Server } from 'node:http';
import { afterEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/infrastructure/http/app.js';

let server: Server | undefined;

async function startApi(): Promise<string> {
  server = createServer(createApp());
  await new Promise<void>((resolve, reject) => {
    server?.once('error', reject);
    server?.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  if (!address || typeof address === 'string') {
    throw new Error('No se pudo obtener el puerto del servidor de prueba.');
  }

  return `http://127.0.0.1:${address.port}`;
}

afterEach(async () => {
  if (!server) return;

  const activeServer = server;
  server = undefined;
  await new Promise<void>((resolve, reject) => {
    activeServer.close((error) => (error ? reject(error) : resolve()));
  });
});

describe('API de tareas', () => {
  it('responde al health check y crea y lista tareas', async () => {
    const baseUrl = await startApi();

    const health = await fetch(`${baseUrl}/health`);
    expect(health.status).toBe(200);
    expect(await health.json()).toEqual({ status: 'ok' });

    const created = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Preparar entrega' }),
    });
    expect(created.status).toBe(201);
    const task = (await created.json()) as {
      id: string;
      title: string;
      completed: boolean;
      createdAt: string;
    };
    expect(task).toMatchObject({ title: 'Preparar entrega', completed: false });
    expect(task.id).toBeTruthy();
    expect(Number.isNaN(Date.parse(task.createdAt))).toBe(false);

    const fetched = await fetch(`${baseUrl}/tasks/${task.id}`);
    expect(fetched.status).toBe(200);
    expect(await fetched.json()).toEqual(task);

    const listed = await fetch(`${baseUrl}/tasks`);
    expect(listed.status).toBe(200);
    expect(await listed.json()).toEqual([task]);
  });

  it('rechaza títulos inválidos y JSON mal formado', async () => {
    const baseUrl = await startApi();

    const missingTitle = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    expect(missingTitle.status).toBe(400);
    expect(await missingTitle.json()).toMatchObject({ error: 'INVALID_TITLE' });

    const malformedJson = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{',
    });
    expect(malformedJson.status).toBe(400);
    expect(await malformedJson.json()).toMatchObject({ error: 'INVALID_JSON' });

    const oversizedBody = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'x'.repeat(11 * 1024) }),
    });
    expect(oversizedBody.status).toBe(413);
    expect(await oversizedBody.json()).toMatchObject({ error: 'PAYLOAD_TOO_LARGE' });
  });

  it('completa una tarea y permite repetir la operación', async () => {
    const baseUrl = await startApi();
    const created = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Revisar pull request' }),
    });
    const task = (await created.json()) as { id: string };

    const firstCompletion = await fetch(`${baseUrl}/tasks/${task.id}/complete`, {
      method: 'PATCH',
    });
    expect(firstCompletion.status).toBe(200);
    expect(await firstCompletion.json()).toMatchObject({
      id: task.id,
      completed: true,
    });

    const repeatedCompletion = await fetch(`${baseUrl}/tasks/${task.id}/complete`, {
      method: 'PATCH',
    });
    expect(repeatedCompletion.status).toBe(200);
    expect(await repeatedCompletion.json()).toMatchObject({ completed: true });
  });

  it('elimina tareas y devuelve 404 cuando no existen', async () => {
    const baseUrl = await startApi();
    const created = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Eliminar esta tarea' }),
    });
    const task = (await created.json()) as { id: string };

    const deleted = await fetch(`${baseUrl}/tasks/${task.id}`, { method: 'DELETE' });
    expect(deleted.status).toBe(204);

    const listed = await fetch(`${baseUrl}/tasks`);
    expect(await listed.json()).toEqual([]);

    const missing = await fetch(`${baseUrl}/tasks/${task.id}/complete`, {
      method: 'PATCH',
    });
    expect(missing.status).toBe(404);
    expect(await missing.json()).toMatchObject({ error: 'TASK_NOT_FOUND' });

    const missingTask = await fetch(`${baseUrl}/tasks/${task.id}`);
    expect(missingTask.status).toBe(404);
  });

  it('responde 404 para rutas desconocidas', async () => {
    const baseUrl = await startApi();
    const response = await fetch(`${baseUrl}/unknown`);

    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({ error: 'NOT_FOUND' });
  });
});
