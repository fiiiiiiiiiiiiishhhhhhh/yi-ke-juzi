// Native vectors inspired by the user's symbol references; decorative, not navigation icons.
function brandMotif(name,extraClass=''){
  const motifs=['citrus','leaf','snow','mountain','sun','flower'];
  if(!motifs.includes(name))name='citrus';
  return `<img class="brand-motif ${extraClass}" src="/yi-ke-juzi/assets/brand/${name}.svg" alt="" aria-hidden="true" width="32" height="32">`;
}
