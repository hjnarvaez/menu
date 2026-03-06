const formConsentimiento = document.getElementById('formConsentimiento');
const aceptaConsentimiento = document.getElementById('aceptaConsentimiento');
const btnAceptar = document.getElementById('btnAceptar');
const btnDescargar = document.getElementById('btnDescargar');
const mensajeConfirmacion = document.getElementById('mensajeConfirmacion');
const anioActual = document.getElementById('anioActual');

const camposRequeridos = [
  {
    input: document.getElementById('nombreCompleto'),
    error: document.getElementById('errorNombre'),
    mensaje: 'Ingrese su nombre completo.'
  },
  {
    input: document.getElementById('identificacion'),
    error: document.getElementById('errorIdentificacion'),
    mensaje: 'Ingrese su número de identificación.'
  },
  {
    input: document.getElementById('correo'),
    error: document.getElementById('errorCorreo'),
    mensaje: 'Ingrese un correo electrónico válido.'
  },
  {
    input: document.getElementById('fecha'),
    error: document.getElementById('errorFecha'),
    mensaje: 'Seleccione la fecha.'
  }
];

anioActual.textContent = new Date().getFullYear();

function validarCampo(campo) {
  const valor = campo.input.value.trim();
  let valido = true;

  if (!valor) {
    valido = false;
  } else if (campo.input.type === 'email') {
    valido = campo.input.checkValidity();
  }

  campo.error.textContent = valido ? '' : campo.mensaje;
  campo.input.setAttribute('aria-invalid', String(!valido));
  return valido;
}

function todosLosCamposValidos() {
  return camposRequeridos.every((campo) => validarCampo(campo));
}

function actualizarEstadoBotonAceptar() {
  const camposCompletos = camposRequeridos.every((campo) => campo.input.value.trim() !== '');
  btnAceptar.disabled = !(aceptaConsentimiento.checked && camposCompletos);
}

camposRequeridos.forEach((campo) => {
  campo.input.addEventListener('input', () => {
    validarCampo(campo);
    actualizarEstadoBotonAceptar();
  });

  campo.input.addEventListener('blur', () => {
    validarCampo(campo);
  });
});

aceptaConsentimiento.addEventListener('change', () => {
  document.getElementById('errorAceptacion').textContent = '';
  actualizarEstadoBotonAceptar();
});

btnDescargar.addEventListener('click', () => {
  // Punto de integración futura para generar/descargar el PDF real desde backend o API.
  window.alert('Función de descarga PDF preparada para integración futura.');
});

formConsentimiento.addEventListener('submit', (event) => {
  event.preventDefault();

  const camposValidos = todosLosCamposValidos();
  const aceptado = aceptaConsentimiento.checked;

  if (!aceptado) {
    document.getElementById('errorAceptacion').textContent = 'Debe aceptar el consentimiento para continuar.';
  }

  if (!camposValidos || !aceptado) {
    mensajeConfirmacion.classList.remove('visible');
    mensajeConfirmacion.textContent = '';
    actualizarEstadoBotonAceptar();
    return;
  }

  const payloadConsentimiento = {
    nombreCompleto: document.getElementById('nombreCompleto').value.trim(),
    identificacion: document.getElementById('identificacion').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    fecha: document.getElementById('fecha').value,
    aceptaConsentimiento: true,
    fechaRegistro: new Date().toISOString()
  };

  registrarConsentimiento(payloadConsentimiento);

  mensajeConfirmacion.classList.add('visible');
  mensajeConfirmacion.textContent = 'Consentimiento registrado correctamente. Gracias por completar el proceso.';
});

function registrarConsentimiento(data) {
  // Función preparada para integrar con backend/API/base de datos.
  // Ejemplo futuro: return fetch('/api/consentimientos', { method: 'POST', body: JSON.stringify(data) });
  console.log('Payload listo para enviar:', data);
}
