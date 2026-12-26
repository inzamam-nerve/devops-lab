const pages = ['/home', '/products', '/cart', '/checkout', '/login'];

for (let i = 0; i < 2000; i++) {
  const m = 30 + Math.floor((i * 60) / 2000);
  const time = (13 + Math.floor(m / 60)) + ':' + String(m % 60).padStart(2, '0');
  const live = m >= 60;
  const page = pages[(i * 7) % 5];
  const ip = i % 4 === 0 ? '203.0.113.50' : '192.168.1.' + (10 + ((i * 13) % 40));
  let status = 200;
  let ms = 50 + ((i * 37) % 600);
  if (live && page === '/checkout' && i % 3 === 0) status = 500;
  if (live && page === '/cart' && i % 13 === 0) status = 500;
  if (live && page === '/products' && i % 2 === 0) ms = 2100 + (i % 900);
  console.log(time, ip, 'GET', page, status, ms);
}
