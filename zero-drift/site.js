const ship = document.querySelector('#ship');
if (ship) {
  const ships = ['Classic','Dart','Manta','Comet','Atlas','Crossfire','Mantis','Ember','Orbit','Swift','Forge'];
  let current = 0;
  function show(step) {
    current = (current + step + ships.length) % ships.length;
    const id = String(current).padStart(2,'0');
    const name = ships[current];
    ship.src = 'assets/' + id + '_' + name.toLowerCase() + '.svg';
    ship.alt = name + ' ship';
    document.querySelector('#shipname').textContent = String(current + 1).padStart(2, '0') + ' / ' + ships.length + ' · ' + name;
  }
  document.querySelector('#prev').onclick = () => show(-1);
  document.querySelector('#next').onclick = () => show(1);
  document.querySelector('.selector').hidden = false;
}
