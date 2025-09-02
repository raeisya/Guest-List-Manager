let guests = [];

function guestList() {
  const guestName = document.getElementById('guestName');
  const guestMsg = document.getElementById('guestMsg');

  const name = guestName.value; // ambil nama dan buang ruang kosong

  if (name !== '') {
    guests.push(name); // tambah ke senarai
    guestMsg.innerHTML = `${name} was added to the list <br>${guests.join(
      ','
    )}`;
    // guestName.value = ''; // kosongkan input lepas tambah
  } else {
    guestMsg.innerHTML = 'Please enter a guest name.';
  }
}
