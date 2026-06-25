(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const U="/data/usuarios.json",$="foodstore_registered_users";async function P(){const e=await fetch(U);if(!e.ok)throw new Error("Error al cargar usuarios");const o=await e.json(),t=JSON.parse(localStorage.getItem($)??"[]");return[...o,...t]}async function x(e,o){return(await P()).find(r=>r.mail.toLowerCase()===e.toLowerCase()&&r.password===o&&!r.eliminado)??null}async function J(e){if((await P()).some(r=>r.mail.toLowerCase()===e.mail.toLowerCase()))return!1;const n=JSON.parse(localStorage.getItem($)??"[]");return n.push(e),localStorage.setItem($,JSON.stringify(n)),!0}const C="foodstore_user",w="foodstore_cart";function T(e,o){localStorage.setItem(e,JSON.stringify(o))}function A(e){const o=localStorage.getItem(e);return o?JSON.parse(o):null}function V(e){localStorage.removeItem(e)}function O(e){T(C,e)}function b(){return A(C)}function j(){V(C),location.hash="#/login"}function v(){return b()?.rol==="ADMIN"}function z(){const e=document.getElementById("app");if(!e)return;e.innerHTML=`
    <h1>Login</h1>

    <form id="login-form">
      <input
        type="email"
        id="mail"
        placeholder="Correo"
        required
      >

      <input
        type="password"
        id="password"
        placeholder="Contraseña"
        required
      >

      <button type="submit">
        Ingresar
      </button>
    </form>

    <div id="error"></div>
  `,document.getElementById("login-form").addEventListener("submit",async t=>{t.preventDefault();const n=document.getElementById("mail"),r=document.getElementById("password"),a=n.value,i=r.value,c=await x(a,i);if(!c){const u=document.getElementById("error");u&&(u.textContent="Usuario o contraseña incorrectos");return}O(c),c.rol==="ADMIN"?location.hash="#/admin/dashboard":location.hash="#/home"})}var B=(e=>(e.ADMIN="ADMIN",e.USUARIO="USUARIO",e))(B||{});function G(){const e=document.getElementById("app");if(!e)return;e.innerHTML=`
    <div class="register-container">

      <h1>Registro</h1>

      <form id="register-form">

        <input
          type="text"
          id="nombre"
          placeholder="Nombre"
          required
        >

        <input
          type="text"
          id="apellido"
          placeholder="Apellido"
          required
        >

        <input
          type="email"
          id="mail"
          placeholder="Correo electrónico"
          required
        >

        <input
          type="text"
          id="celular"
          placeholder="Celular"
        >

        <input
          type="password"
          id="password"
          placeholder="Contraseña"
          required
        >

        <input
          type="password"
          id="confirmPassword"
          placeholder="Confirmar contraseña"
          required
        >

        <button type="submit">
          Registrarse
        </button>

      </form>

      <div id="error"></div>

      <p>
        ¿Ya tienes cuenta?
        <a href="#/login">
          Iniciar sesión
        </a>
      </p>

    </div>
  `,document.getElementById("register-form").addEventListener("submit",async t=>{t.preventDefault();const n=document.getElementById("nombre").value,r=document.getElementById("apellido").value,a=document.getElementById("mail").value,i=document.getElementById("celular").value,c=document.getElementById("password").value,u=document.getElementById("confirmPassword").value,s=document.getElementById("error");if(c!==u){s&&(s.textContent="Las contraseñas no coinciden");return}if(c.length<6){s&&(s.textContent="La contraseña debe tener al menos 6 caracteres");return}const d={id:Date.now(),nombre:n,apellido:r,mail:a,celular:i,password:c,rol:B.USUARIO,eliminado:!1};if(!await J(d)){s&&(s.textContent="Ya existe un usuario con ese correo");return}O(d),alert("Usuario registrado correctamente"),location.hash="#/home"})}const _="/data/productos.json";async function L(){const e=await fetch(_);if(!e.ok)throw new Error("Error al cargar productos");return await e.json()}async function D(){return(await L()).filter(o=>o.disponible&&!o.eliminado)}async function Q(e){return(await L()).find(t=>t.id===e)}const Y="/data/categorias.json";async function Z(){const e=await fetch(Y);if(!e.ok)throw new Error("Error al cargar categorías");return await e.json()}async function M(){return(await Z()).filter(o=>!o.eliminado)}function g(){return A(w)??[]}function h(e){T(w,e)}function K(){h([])}function R(e,o=1){const t=g(),n=t.find(r=>r.producto.id===e.id);if(n){const r=n.cantidad+o;if(r>e.stock){alert("No hay suficiente stock");return}n.cantidad=r}else{if(o>e.stock){alert("No hay suficiente stock");return}t.push({producto:e,cantidad:o})}h(t)}function W(e){const o=g().filter(t=>t.producto.id!==e);h(o)}function H(){return g().reduce((e,o)=>e+o.producto.precio*o.cantidad,0)}function X(e){const o=g(),t=o.find(n=>n.producto.id===e);if(t){if(t.cantidad>=t.producto.stock){alert("Stock máximo alcanzado");return}t.cantidad++}h(o)}function ee(e){const o=g(),t=o.find(n=>n.producto.id===e);if(t){if(t.cantidad--,t.cantidad<=0){const n=o.filter(r=>r.producto.id!==e);h(n);return}h(o)}}async function te(){const e=document.getElementById("app");if(!e)return;const o=b(),t=await D(),n=await M();e.innerHTML=`
    <div class="home-container">

      <header>
        <h1>FoodStore</h1>

        <div>
          <span>${o?.nombre??""}</span>

          <button id="logout-btn">
            Cerrar sesión
          </button>
        </div>
      </header>

      <main>

        <h2>Productos</h2>

        <div class="filtros">

          <input
            id="buscar-input"
            type="text"
            placeholder="Buscar producto..."
          >

          <select id="categoria-select">
            <option value="">
              Todas las categorías
            </option>

            ${n.map(d=>`
              <option value="${d.id}">
                ${d.nombre}
              </option>
            `).join("")}
          </select>

          <select id="orden-select">
            <option value="">
              Ordenar
            </option>

            <option value="az">
              Nombre A-Z
            </option>

            <option value="za">
              Nombre Z-A
            </option>

            <option value="precioAsc">
              Precio menor a mayor
            </option>

            <option value="precioDesc">
              Precio mayor a menor
            </option>
          </select>

        </div>

        <p id="contador-productos"></p>

        <div id="productos-grid"></div>

      </main>

    </div>
  `,document.getElementById("logout-btn")?.addEventListener("click",j);const r=document.getElementById("buscar-input"),a=document.getElementById("categoria-select"),i=document.getElementById("orden-select"),c=document.getElementById("productos-grid"),u=document.getElementById("contador-productos");if(!c||!u)return;function s(){let d=[...t];const f=r.value.trim().toLowerCase();f&&(d=d.filter(l=>l.nombre.toLowerCase().includes(f)));const p=Number(a.value);switch(a.value&&(d=d.filter(l=>l.categoriaId===p)),i.value){case"az":d.sort((l,m)=>l.nombre.localeCompare(m.nombre));break;case"za":d.sort((l,m)=>m.nombre.localeCompare(l.nombre));break;case"precioAsc":d.sort((l,m)=>l.precio-m.precio);break;case"precioDesc":d.sort((l,m)=>m.precio-l.precio);break}u.textContent=`Productos encontrados: ${d.length}`,c.innerHTML="",d.forEach(l=>{const m=document.createElement("div");m.className="producto-card",m.innerHTML=`
          <img
            src="${l.imagen}"
            alt="${l.nombre}"
            width="200"
          >

          <h3>
            ${l.nombre}
          </h3>

          <p>
            ${l.descripcion}
          </p>

          <p>
            Precio:
            $${l.precio}
          </p>

          <p>
            Stock:
            ${l.stock}
          </p>

          <p>
            ${l.disponible?"Disponible":"No disponible"}
          </p>

          <button
            class="detalle-btn"
          >
            Ver detalle
          </button>

          <button
            class="carrito-btn"
          >
            Agregar al carrito
          </button>
        `,m.querySelector(".detalle-btn")?.addEventListener("click",()=>{location.hash=`#/product/${l.id}`}),m.querySelector(".carrito-btn")?.addEventListener("click",()=>{R(l),alert("Producto agregado al carrito")}),c.appendChild(m)})}r.addEventListener("input",s),a.addEventListener("change",s),i.addEventListener("change",s),s()}function E(){const e=H(),o=e>0?1500:0,t=e+o,n=document.getElementById("app");if(!n)return;const r=g();n.innerHTML=`
  <h1>Carrito</h1>

  <div id="cart-items"></div>

  <hr>

  <h3>
    Subtotal: $${e}
  </h3>

  <h3>
    Envío: $${o}
  </h3>

  <h2>
    Total: $${t}
  </h2>

  <button id="checkout-btn">
    Finalizar compra
  </button>

  <button id="volver-btn">
    Seguir comprando
  </button>
`;const a=document.getElementById("cart-items");if(a){if(r.length===0){a.innerHTML="<p>El carrito está vacío</p>";return}r.forEach(i=>{const c=document.createElement("div"),u=i.producto.precio*i.cantidad;c.innerHTML=`
  <h3>
    ${i.producto.nombre}
  </h3>

  <p>
    Precio unitario:
    $${i.producto.precio}
  </p>

  <p>
    Cantidad:
    ${i.cantidad}
  </p>

  <p>
    Subtotal:
    $${u}
  </p>

  <button class="menos-btn">
    -
  </button>

  <button class="mas-btn">
    +
  </button>

  <button class="eliminar-btn">
    Eliminar
  </button>
`,c.querySelector(".mas-btn")?.addEventListener("click",()=>{X(i.producto.id),E()}),c.querySelector(".menos-btn")?.addEventListener("click",()=>{ee(i.producto.id),E()}),c.querySelector(".eliminar-btn")?.addEventListener("click",()=>{W(i.producto.id),E()}),a.appendChild(c)}),document.getElementById("checkout-btn")?.addEventListener("click",()=>{location.hash="#/checkout"}),document.getElementById("volver-btn")?.addEventListener("click",()=>{location.hash="#/home"})}}var S=(e=>(e.PENDIENTE="PENDIENTE",e.CONFIRMADO="CONFIRMADO",e.TERMINADO="TERMINADO",e.CANCELADO="CANCELADO",e))(S||{});function oe(){const e=document.getElementById("app");if(!e)return;const o=g(),t=H(),n=t>0?1500:0,r=t+n;if(o.length===0){e.innerHTML=`
      <h1>Checkout</h1>

      <p>
        No hay productos en el carrito.
      </p>

      <button id="volver-btn">
        Volver al catálogo
      </button>
    `,document.getElementById("volver-btn")?.addEventListener("click",()=>{location.hash="#/home"});return}e.innerHTML=`
    <h1>
      Checkout
    </h1>

    <h2>
      Resumen de compra
    </h2>

    <div id="resumen-compra">

      ${o.map(a=>`
          <div>

            <strong>
              ${a.producto.nombre}
            </strong>

            <p>
              Cantidad:
              ${a.cantidad}
            </p>

            <p>
              Subtotal:
              $${a.producto.precio*a.cantidad}
            </p>

          </div>
        `).join("")}

    </div>

    <hr>

    <p>
      Subtotal:
      $${t}
    </p>

    <p>
      Envío:
      $${n}
    </p>

    <h2>
      Total:
      $${r}
    </h2>

    <label>
      Teléfono
    </label>

    <br>

    <input
      id="telefono"
      type="text"
      placeholder="Ingrese teléfono"
    >

    <br><br>

    <label>
      Forma de pago
    </label>

    <br>

    <select id="formaPago">

      <option value="TARJETA">
        Tarjeta
      </option>

      <option value="TRANSFERENCIA">
        Transferencia
      </option>

      <option value="EFECTIVO">
        Efectivo
      </option>

    </select>

    <br><br>

    <button id="confirmar-btn">
      Confirmar compra
    </button>

    <button id="cancelar-btn">
      Cancelar
    </button>
  `,document.getElementById("cancelar-btn")?.addEventListener("click",()=>{location.hash="#/cart"}),document.getElementById("confirmar-btn")?.addEventListener("click",()=>{const a=b();if(!a){alert("Debe iniciar sesión");return}if(document.getElementById("telefono").value.trim().length<6){alert("Ingrese un teléfono válido");return}const c=document.getElementById("formaPago").value,u=o.map(f=>({idProducto:f.producto.id,cantidad:f.cantidad,subtotal:f.producto.precio*f.cantidad})),s={id:Date.now(),usuarioId:a.id,fecha:new Date().toISOString(),estado:S.PENDIENTE,formaPago:c,detalles:u,total:r,eliminado:!1},d=JSON.parse(localStorage.getItem("pedidos")??"[]");d.push(s),localStorage.setItem("pedidos",JSON.stringify(d)),K(),alert("Pedido realizado correctamente"),location.hash="#/my-orders"})}function ne(){const e=document.getElementById("app");if(!e)return;const o=b();if(!o){location.hash="#/login";return}const n=JSON.parse(localStorage.getItem("pedidos")??"[]").filter(a=>a.usuarioId===o.id&&!a.eliminado);e.innerHTML=`
    <h1>
      Mis pedidos
    </h1>

    <div id="pedidos">
    </div>

    <br>

    <button id="volver-btn">
      Volver al catálogo
    </button>
  `,document.getElementById("volver-btn")?.addEventListener("click",()=>{location.hash="#/home"});const r=document.getElementById("pedidos");if(r){if(n.length===0){r.innerHTML=`
      <p>
        No tienes pedidos registrados.
      </p>
      `;return}n.sort((a,i)=>i.id-a.id).forEach(a=>{const i=document.createElement("div");i.className="pedido-card",i.innerHTML=`
          <h3>
            Pedido #${a.id}
          </h3>

          <p>
            Fecha:
            ${new Date(a.fecha).toLocaleString()}
          </p>

          <p>
            Estado:
            ${a.estado}
          </p>

          <p>
            Forma de pago:
            ${a.formaPago}
          </p>

          <p>
            Total:
            $${a.total}
          </p>

          <button
            class="detalle-btn"
          >
            Ver detalle
          </button>

          <div
            class="detalle-pedido"
            style="display:none;"
          >
            <h4>
              Productos
            </h4>

            ${a.detalles.map(s=>`
                    <p>
                      Producto ID:
                      ${s.idProducto}
                      |
                      Cantidad:
                      ${s.cantidad}
                      |
                      Subtotal:
                      $${s.subtotal}
                    </p>
                  `).join("")}
          </div>
        `;const c=i.querySelector(".detalle-btn"),u=i.querySelector(".detalle-pedido");c?.addEventListener("click",()=>{u.style.display=u.style.display==="none"?"block":"none"}),r.appendChild(i)})}}async function re(e){const o=document.getElementById("app");if(!o)return;const t=await Q(e);if(!t){o.innerHTML=`
      <h1>
        Producto no encontrado
      </h1>

      <a href="#/home">
        Volver
      </a>
    `;return}const n=t.disponible&&t.stock>0;o.innerHTML=`
    <div>

      <button id="volver-btn">
        ← Volver
      </button>

      <h1>
        ${t.nombre}
      </h1>

      <img
        src="${t.imagen}"
        alt="${t.nombre}"
        width="300"
      >

      <p>
        ${t.descripcion}
      </p>

      <h2>
        $${t.precio}
      </h2>

      <p>
        Stock:
        ${t.stock}
      </p>

      <p>
        Estado:
        ${n?"Disponible":"No disponible"}
      </p>

      <label>
        Cantidad:
      </label>

      <input
        id="cantidad-input"
        type="number"
        min="1"
        max="${t.stock}"
        value="1"
      >

      <br><br>

      <button
        id="agregar-btn"
        ${n?"":"disabled"}
      >
        Agregar al carrito
      </button>

    </div>
  `,document.getElementById("volver-btn")?.addEventListener("click",()=>{location.hash="#/home"}),document.getElementById("agregar-btn")?.addEventListener("click",()=>{const r=Number(document.getElementById("cantidad-input").value);if(r<=0){alert("Cantidad inválida");return}if(r>t.stock){alert("No hay suficiente stock");return}R(t,r),alert("Producto agregado al carrito")})}async function ae(){const e=document.getElementById("app");if(!e)return;const o=await D(),t=await M(),r=JSON.parse(localStorage.getItem("pedidos")??"[]").filter(p=>!p.eliminado),a=o.filter(p=>p.stock>0).length,i=o.filter(p=>p.stock<=0).length,c=r.filter(p=>p.estado==="PENDIENTE").length,u=r.filter(p=>p.estado==="CONFIRMADO").length,s=r.filter(p=>p.estado==="TERMINADO").length,d=r.filter(p=>p.estado==="CANCELADO").length,f=r.reduce((p,l)=>p+l.total,0);e.innerHTML=`
    <h1>
      Panel de Administración
    </h1>

    <hr>

    <div>

      <h2>
        Estadísticas Generales
      </h2>

      <p>
        Categorías activas:
        ${t.length}
      </p>

      <p>
        Productos activos:
        ${o.length}
      </p>

      <p>
        Productos disponibles:
        ${a}
      </p>

      <p>
        Productos sin stock:
        ${i}
      </p>

      <p>
        Pedidos:
        ${r.length}
      </p>

      <p>
        Ventas totales:
        $${f}
      </p>

    </div>

    <hr>

    <div>

      <h2>
        Estado de Pedidos
      </h2>

      <p>
        Pendientes:
        ${c}
      </p>

      <p>
        Confirmados:
        ${u}
      </p>

      <p>
        Terminados:
        ${s}
      </p>

      <p>
        Cancelados:
        ${d}
      </p>

    </div>

    <hr>

    <div>

      <h2>
        Administración
      </h2>

      <a href="#/admin/categories">
        Gestionar Categorías
      </a>

      <br><br>

      <a href="#/admin/products">
        Gestionar Productos
      </a>

      <br><br>

      <a href="#/admin/orders">
        Gestionar Pedidos
      </a>

      <br><br>

      <a href="#/home">
        Volver al sitio
      </a>

    </div>
  `}function ie(){const e=document.getElementById("app");if(!e)return;e.innerHTML=`
    <h1>Categorías</h1>

    <button id="nueva-categoria">
      Nueva Categoría
    </button>

    <hr>

    <div id="lista-categorias"></div>
  `,I(),document.getElementById("nueva-categoria")?.addEventListener("click",ce)}function y(){return JSON.parse(localStorage.getItem("categorias")??"[]")}function k(e){localStorage.setItem("categorias",JSON.stringify(e))}function I(){const e=document.getElementById("lista-categorias");if(!e)return;const o=y();e.innerHTML="",o.forEach(t=>{const n=document.createElement("div");n.innerHTML=`
        <h3>${t.nombre}</h3>

        <p>
          ${t.descripcion??""}
        </p>

        <button
          class="editar"
          data-id="${t.id}"
        >
          Editar
        </button>

        <button
          class="eliminar"
          data-id="${t.id}"
        >
          Eliminar
        </button>

        <hr>
      `,e.appendChild(n)}),document.querySelectorAll(".editar").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.dataset.id);se(n)})}),document.querySelectorAll(".eliminar").forEach(t=>{t.addEventListener("click",()=>{const n=Number(t.dataset.id);de(n)})})}function ce(){const e=prompt("Nombre de la categoría:");if(!e||!e.trim()){alert("El nombre es obligatorio");return}const o=prompt("Descripción:")??"",t=y(),n={id:Date.now(),nombre:e,descripcion:o,eliminado:!1};t.push(n),k(t),I()}function se(e){const o=y().filter(a=>!a.eliminado),t=o.find(a=>a.id===e);if(!t)return;const n=prompt("Nuevo nombre:",t.nombre);n&&n.trim()&&(t.nombre=n);const r=prompt("Nueva descripción:",t.descripcion??"");r!==null&&(t.descripcion=r),k(o),I()}function de(e){if(!confirm("¿Eliminar categoría?"))return;const t=y(),n=t.find(r=>r.id===e);n&&(n.eliminado=!0,k(t),I())}async function le(){const e=document.getElementById("app");if(!e)return;let o=await L();e.innerHTML=`
    <h1>
      Productos
    </h1>

    <button id="nuevo-producto-btn">
      Nuevo Producto
    </button>

    <br><br>

    <div id="productos-admin">
    </div>

    <br>

    <a href="#/admin">
      Volver al panel
    </a>
  `;const t=document.getElementById("productos-admin");if(!t)return;const n=t;function r(){localStorage.setItem("productos",JSON.stringify(o))}function a(){n.innerHTML="",o.forEach(i=>{const c=document.createElement("div");c.innerHTML=`
          <h3>
            ${i.nombre}
          </h3>

          <p>
            Precio:
            $${i.precio}
          </p>

          <p>
            Stock:
            ${i.stock}
          </p>

          <p>
            ${i.disponible?"Disponible":"No disponible"}
          </p>

          <button class="editar-btn">
            Editar
          </button>

          <button class="eliminar-btn">
            Eliminar
          </button>

          <hr>
        `,c.querySelector(".editar-btn")?.addEventListener("click",()=>{const u=prompt("Nombre",i.nombre);if(!u)return;const s=Number(prompt("Precio",String(i.precio))),d=Number(prompt("Stock",String(i.stock)));i.nombre=u,i.precio=s,i.stock=d,r(),a()}),c.querySelector(".eliminar-btn")?.addEventListener("click",()=>{confirm("¿Eliminar producto?")&&(i.eliminado=!0,r(),a())}),n.appendChild(c)})}document.getElementById("nuevo-producto-btn")?.addEventListener("click",()=>{const i=prompt("Nombre del producto");if(!i)return;const c=Number(prompt("Precio")),u=Number(prompt("Stock")),s={id:Date.now(),nombre:i,descripcion:"",precio:c,stock:u,imagen:"",disponible:!0,eliminado:!1,categoriaId:1};o.push(s),r(),a()}),a()}function ue(){const e=document.getElementById("app");e&&(e.innerHTML=`
    <h1>Pedidos</h1>

    <label>
      Filtrar por estado:
    </label>

    <select id="estado-filter">
      <option value="">
        Todos
      </option>

      <option value="PENDIENTE">
        PENDIENTE
      </option>

      <option value="CONFIRMADO">
        CONFIRMADO
      </option>

      <option value="TERMINADO">
        TERMINADO
      </option>

      <option value="CANCELADO">
        CANCELADO
      </option>
    </select>

    <hr>

    <div id="orders-list"></div>
  `,N(),document.getElementById("estado-filter")?.addEventListener("change",N))}function q(){return JSON.parse(localStorage.getItem("pedidos")??"[]")}function pe(e){localStorage.setItem("pedidos",JSON.stringify(e))}function N(){const e=document.getElementById("orders-list");if(!e)return;const o=document.getElementById("estado-filter")?.value;let t=q().filter(n=>!n.eliminado);o&&(t=t.filter(n=>n.estado===o)),e.innerHTML="",t.forEach(n=>{const r=document.createElement("div");r.innerHTML=`
        <h3>
          Pedido #${n.id}
        </h3>

        <p>
          Usuario:
          ${n.usuarioId}
        </p>

        <p>
          Fecha:
          ${n.fecha}
        </p>

        <p>
          Forma de pago:
          ${n.formaPago}
        </p>

        <p>
          Estado:
          ${n.estado}
        </p>

        <p>
          Total:
          $${n.total}
        </p>

        <button
          class="estado-btn"
          data-id="${n.id}"
        >
          Cambiar Estado
        </button>

        <hr>
      `,e.appendChild(r)}),document.querySelectorAll(".estado-btn").forEach(n=>{n.addEventListener("click",()=>{const r=Number(n.dataset.id);me(r)})})}function me(e){const o=q(),t=o.find(a=>a.id===e);if(!t)return;const n=prompt(`Nuevo estado:
PENDIENTE
CONFIRMADO
TERMINADO
CANCELADO`,t.estado);if(!n)return;if(!Object.values(S).includes(n)){alert("Estado inválido");return}t.estado=n,pe(o),N()}function F(){const e=location.hash||"#/login";if(!b()&&e!=="#/login"&&e!=="#/register"){location.hash="#/login";return}if(e.startsWith("#/product/")){const t=Number(e.split("/")[2]);re(t);return}switch(e){case"#/login":z();break;case"#/register":G();break;case"#/home":te();break;case"#/cart":E();break;case"#/checkout":oe();break;case"#/my-orders":ne();break;case"#/admin/dashboard":if(!v()){location.hash="#/home";return}ae();break;case"#/admin/categories":if(!v()){location.hash="#/home";return}ie();break;case"#/admin/products":if(!v()){location.hash="#/home";return}le();break;case"#/admin/orders":if(!v()){location.hash="#/home";return}ue();break;default:location.hash="#/login"}}window.addEventListener("load",F);window.addEventListener("hashchange",F);
