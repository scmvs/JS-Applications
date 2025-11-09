function loadRepos() {
   fetch('https://api.github.com/users/testnakov/repos')
      .then(Response => Response.text())
      .then(data => {
         const output = document.getElementById('res');
         output.textContent = data;
      });
}