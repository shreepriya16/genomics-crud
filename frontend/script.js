document.getElementById('geneForm').addEventListener('submit', (e) => {
  e.preventDefault(); // stop page reload

  const geneName = document.getElementById('geneName').value;
  const sequence = document.getElementById('sequence').value;

  // ✅ Create a new <p> element to display the gene
  const p = document.createElement('p');
  p.textContent = `${geneName} : ${sequence}`;

  // ✅ Append it to the geneList div
  document.getElementById('geneList').appendChild(p);

  // Clear the form fields
  document.getElementById('geneName').value = '';
  document.getElementById('sequence').value = '';
});
