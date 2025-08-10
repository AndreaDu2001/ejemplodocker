const navHTML = `
  <nav class="navbar">
    <div class="navbar-container">
      <a href="/index.html" class="navbar-logo">Proforma Electrónica</a>
      <ul class="navbar-menu">
        <li><a href="/index.html" class="navbar-item">Inicio</a></li>
        <li><a href="/formularios/andy.html" class="navbar-item">Formulario Andy Hierro</a></li>
        <li><a href="/formularios/ecualimpio.html" class="navbar-item">Formulario Ecualimpio</a></li>
        <!--<li><a href="contacto.html" class="navbar-item">Contacto</a></li> -->
      </ul>
    </div>
  </nav>
`;

// Insertar el HTML del nav al principio del body
document.addEventListener("DOMContentLoaded", function() {
  const body = document.querySelector("body");
  body.insertAdjacentHTML('afterbegin', navHTML);
});
