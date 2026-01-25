export default function show_popup(state: boolean) {
  console.log('imhere');
  const popup = document.getElementById('popup__canvas');

  if (state) {
    if (popup) popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    popup?.focus();
  } else if (popup) {
    popup.style.display = 'none';
    document.body.style.overflow = 'scroll';
  }
}
