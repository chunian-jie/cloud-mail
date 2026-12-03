import app from '../hono/hono';
import { dbInit } from '../init/init';

app.get('/init/:secret', (c) => {
	return dbInit.init(c);
})

app.post('/init', (c) => {
  const auth = c.req.header('Authorization') || '';
  return dbInit.init(c, auth.startsWith('Bearer ') ? auth.slice(7) : '');
});
