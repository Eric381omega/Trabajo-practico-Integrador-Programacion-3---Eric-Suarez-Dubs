package com.tp.jpa;

import com.tp.jpa.model.enums.EstadoPedido;
import com.tp.jpa.model.enums.FormaPago;
import com.tp.jpa.model.enums.Rol;
import com.tp.jpa.model.*;
import com.tp.jpa.repository.CategoriaRepository;
import com.tp.jpa.repository.PedidoRepository;
import com.tp.jpa.repository.ProductoRepository;
import com.tp.jpa.repository.UsuarioRepository;
import com.tp.jpa.util.JPAUtil;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;

import java.time.LocalDate;
import java.util.*;

public class Main {

    private static final Scanner sc = new Scanner(System.in);

    private static final CategoriaRepository categoriaRepo = new CategoriaRepository();
    private static final ProductoRepository productoRepo = new ProductoRepository();
    private static final UsuarioRepository usuarioRepo = new UsuarioRepository();
    private static final PedidoRepository pedidoRepo = new PedidoRepository();

    public static void main(String[] args) {
        boolean salir = false;

        while (!salir) {
            System.out.println("\n===== FOOD STORE =====");
            System.out.println("1. Gestionar Categorías");
            System.out.println("2. Gestionar Productos");
            System.out.println("3. Gestionar Usuarios");
            System.out.println("4. Gestionar Pedidos");
            System.out.println("5. Reportes");
            System.out.println("0. Salir");
            System.out.print("Opción: ");

            String opcion = sc.nextLine().trim();

            switch (opcion) {
                case "1":
                    menuCategorias();
                    break;
                case "2":
                    menuProductos();
                    break;
                case "3":
                    menuUsuarios();
                    break;
                case "4":
                    menuPedidos();
                    break;
                case "5":
                    menuReportes();
                    break;
                case "0":
                    salir = true;
                    JPAUtil.close();
                    System.out.println("¡Hasta luego!");
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
        sc.close();
    }

    private static void menuCategorias() {
        boolean volver = false;

        while (!volver) {
            System.out.println("\n===== CATEGORÍAS =====");
            System.out.println("1. Alta");
            System.out.println("2. Modificar");
            System.out.println("3. Baja lógica");
            System.out.println("4. Listado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            switch (op) {
                case "1":
                    altaCategoria();
                    break;
                case "2":
                    modificarCategoria();
                    break;
                case "3":
                    bajaCategoria();
                    break;
                case "4":
                    listarCategorias();
                    break;
                case "0":
                    volver = true;
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
    }

    private static void listarCategorias() {
        List<Categoria> categorias = categoriaRepo.listarActivos();
        if (categorias.isEmpty()) {
            System.out.println("No hay categorías.");
            return;
        }
        for (Categoria c : categorias) {
            System.out.println("ID: " + c.getId() + " | Nombre: " + c.getNombre() + " | Descripción: " + c.getDescripcion());
        }
    }

    private static void altaCategoria() {
        System.out.print("Nombre: ");
        String nombre = sc.nextLine();
        if (nombre.isBlank()) {
            System.out.println("El nombre es obligatorio.");
            return;
        }
        System.out.print("Descripción: ");
        String descripcion = sc.nextLine();

        Categoria categoria = Categoria.builder()
                .nombre(nombre)
                .descripcion(descripcion.isBlank() ? null : descripcion)
                .build();

        categoria = categoriaRepo.guardar(categoria);
        System.out.println("Categoría creada con ID: " + categoria.getId());
    }

    private static void modificarCategoria() {
        listarCategorias();
        System.out.print("ID de categoría a modificar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Categoria> opt = categoriaRepo.buscarPorId(id);
        if (opt.isEmpty() || opt.get().isEliminado()) {
            System.out.println("Categoría no encontrada.");
            return;
        }

        Categoria categoria = opt.get();
        System.out.println("Nombre actual: " + categoria.getNombre());
        System.out.print("Nuevo nombre (dejar vacío para conservar): ");
        String nombre = sc.nextLine();
        if (!nombre.isBlank()) {
            categoria.setNombre(nombre);
        }

        System.out.println("Descripción actual: " + categoria.getDescripcion());
        System.out.print("Nueva descripción (dejar vacío para conservar): ");
        String descripcion = sc.nextLine();
        if (!descripcion.isBlank()) {
            categoria.setDescripcion(descripcion);
        }

        categoriaRepo.guardar(categoria);
        System.out.println("Categoría modificada.");
    }

    private static void bajaCategoria() {
        listarCategorias();
        System.out.print("ID de categoría a eliminar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        boolean eliminado = categoriaRepo.eliminarLogico(id);
        if (eliminado) {
            System.out.println("Categoría dada de baja.");
        } else {
            System.out.println("Categoría no encontrada.");
        }
    }

    private static void menuProductos() {
        boolean volver = false;

        while (!volver) {
            System.out.println("\n===== PRODUCTOS =====");
            System.out.println("1. Alta");
            System.out.println("2. Modificar");
            System.out.println("3. Baja lógica");
            System.out.println("4. Listado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            switch (op) {
                case "1":
                    altaProducto();
                    break;
                case "2":
                    modificarProducto();
                    break;
                case "3":
                    bajaProducto();
                    break;
                case "4":
                    listarProductos();
                    break;
                case "0":
                    volver = true;
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
    }

    private static void listarProductos() {
        List<Producto> productos = productoRepo.listarActivos();
        if (productos.isEmpty()) {
            System.out.println("No hay productos.");
            return;
        }
        for (Producto p : productos) {
            System.out.println("ID: " + p.getId() + " | Nombre: " + p.getNombre() +
                    " | Precio: $" + p.getPrecio() + " | Stock: " + p.getStock() +
                    " | Disponible: " + (p.getDisponible() ? "Sí" : "No"));
        }
    }

    private static void altaProducto() {
        List<Categoria> categorias = categoriaRepo.listarActivos();
        if (categorias.isEmpty()) {
            System.out.println("Primero debe crear una categoría.");
            return;
        }

        System.out.println("\nCategorías disponibles:");
        for (Categoria c : categorias) {
            System.out.println(c.getId() + " - " + c.getNombre());
        }

        System.out.print("ID de categoría: ");
        Long catId;
        try {
            catId = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Categoria> optCat = categoriaRepo.buscarPorId(catId);
        if (optCat.isEmpty()) {
            System.out.println("Categoría no encontrada.");
            return;
        }

        System.out.print("Nombre: ");
        String nombre = sc.nextLine();
        if (nombre.isBlank()) {
            System.out.println("El nombre es obligatorio.");
            return;
        }

        System.out.print("Descripción: ");
        String descripcion = sc.nextLine();

        System.out.print("Precio: ");
        Double precio;
        try {
            precio = Double.parseDouble(sc.nextLine());
            if (precio <= 0) {
                System.out.println("El precio debe ser mayor a 0.");
                return;
            }
        } catch (NumberFormatException e) {
            System.out.println("Precio inválido.");
            return;
        }

        System.out.print("Stock: ");
        Integer stock;
        try {
            stock = Integer.parseInt(sc.nextLine());
            if (stock < 0) {
                System.out.println("El stock no puede ser negativo.");
                return;
            }
        } catch (NumberFormatException e) {
            System.out.println("Stock inválido.");
            return;
        }

        System.out.print("Imagen (URL): ");
        String imagen = sc.nextLine();

        System.out.print("Disponible (S/N): ");
        String disp = sc.nextLine();
        boolean disponible = disp.equalsIgnoreCase("S");

        Producto producto = Producto.builder()
                .nombre(nombre)
                .descripcion(descripcion.isBlank() ? null : descripcion)
                .precio(precio)
                .stock(stock)
                .imagen(imagen.isBlank() ? null : imagen)
                .disponible(disponible)
                .build();

        Categoria categoria = optCat.get();

        producto.setCategoria(categoria);

        productoRepo.guardar(producto);
        
        System.out.println("Producto creado.");
    }

    private static void modificarProducto() {
        listarProductos();
        System.out.print("ID de producto a modificar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Producto> opt = productoRepo.buscarPorId(id);
        if (opt.isEmpty() || opt.get().isEliminado()) {
            System.out.println("Producto no encontrado.");
            return;
        }

        Producto producto = opt.get();

        System.out.println("Nombre actual: " + producto.getNombre());
        System.out.print("Nuevo nombre (dejar vacío para conservar): ");
        String nombre = sc.nextLine();
        if (!nombre.isBlank()) {
            producto.setNombre(nombre);
        }

        System.out.println("Precio actual: $" + producto.getPrecio());
        System.out.print("Nuevo precio (dejar vacío para conservar): ");
        String precioStr = sc.nextLine();
        if (!precioStr.isBlank()) {
            try {
                Double precio = Double.parseDouble(precioStr);
                if (precio <= 0) {
                    System.out.println("El precio debe ser mayor a 0.");
                    return;
                }
                producto.setPrecio(precio);
            } catch (NumberFormatException e) {
                System.out.println("Precio inválido.");
                return;
            }
        }

        System.out.println("Stock actual: " + producto.getStock());
        System.out.print("Nuevo stock (dejar vacío para conservar): ");
        String stockStr = sc.nextLine();
        if (!stockStr.isBlank()) {
            try {
                Integer stock = Integer.parseInt(stockStr);
                if (stock < 0) {
                    System.out.println("El stock no puede ser negativo.");
                    return;
                }
                producto.setStock(stock);
            } catch (NumberFormatException e) {
                System.out.println("Stock inválido.");
                return;
            }
        }

        productoRepo.guardar(producto);
        System.out.println("Producto modificado.");
    }

    private static void bajaProducto() {
        listarProductos();
        System.out.print("ID de producto a eliminar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        boolean eliminado = productoRepo.eliminarLogico(id);
        if (eliminado) {
            System.out.println("Producto dado de baja.");
        } else {
            System.out.println("Producto no encontrado.");
        }
    }

    private static void menuUsuarios() {
        boolean volver = false;

        while (!volver) {
            System.out.println("\n===== USUARIOS =====");
            System.out.println("1. Alta");
            System.out.println("2. Modificar");
            System.out.println("3. Baja lógica");
            System.out.println("4. Listado");
            System.out.println("5. Buscar por mail");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            switch (op) {
                case "1":
                    altaUsuario();
                    break;
                case "2":
                    modificarUsuario();
                    break;
                case "3":
                    bajaUsuario();
                    break;
                case "4":
                    listarUsuarios();
                    break;
                case "5":
                    buscarUsuarioPorMail();
                    break;
                case "0":
                    volver = true;
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
    }

    private static void listarUsuarios() {
        List<Usuario> usuarios = usuarioRepo.listarActivos();
        if (usuarios.isEmpty()) {
            System.out.println("No hay usuarios.");
            return;
        }
        for (Usuario u : usuarios) {
            System.out.println("ID: " + u.getId() + " | Nombre: " + u.getNombre() + " " + u.getApellido() +
                    " | Mail: " + u.getMail() + " | Rol: " + u.getRol());
        }
    }

    private static void altaUsuario() {
        System.out.print("Nombre: ");
        String nombre = sc.nextLine();
        if (nombre.isBlank()) {
            System.out.println("El nombre es obligatorio.");
            return;
        }

        System.out.print("Apellido: ");
        String apellido = sc.nextLine();
        if (apellido.isBlank()) {
            System.out.println("El apellido es obligatorio.");
            return;
        }

        System.out.print("Mail: ");
        String mail = sc.nextLine();
        if (mail.isBlank()) {
            System.out.println("El mail es obligatorio.");
            return;
        }

        if (usuarioRepo.buscarPorMail(mail).isPresent()) {
            System.out.println("Ya existe un usuario con ese mail.");
            return;
        }

        System.out.print("Celular: ");
        String celular = sc.nextLine();

        System.out.print("Contraseña: ");
        String contraseña = sc.nextLine();
        if (contraseña.isBlank()) {
            System.out.println("La contraseña es obligatoria.");
            return;
        }

        System.out.print("Rol (ADMIN/USUARIO): ");
        String rolStr = sc.nextLine();
        Rol rol;
        try {
            rol = Rol.valueOf(rolStr.toUpperCase());
        } catch (IllegalArgumentException e) {
            System.out.println("Rol inválido. Se asignará USUARIO.");
            rol = Rol.USUARIO;
        }

        Usuario usuario = Usuario.builder()
                .nombre(nombre)
                .apellido(apellido)
                .mail(mail)
                .celular(celular.isBlank() ? null : celular)
                .contraseña(contraseña)
                .rol(rol)
                .build();

        usuario = usuarioRepo.guardar(usuario);
        System.out.println("Usuario creado con ID: " + usuario.getId());
    }

    private static void modificarUsuario() {
        listarUsuarios();
        System.out.print("ID de usuario a modificar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Usuario> opt = usuarioRepo.buscarPorId(id);
        if (opt.isEmpty() || opt.get().isEliminado()) {
            System.out.println("Usuario no encontrado.");
            return;
        }

        Usuario usuario = opt.get();

        System.out.println("Nombre actual: " + usuario.getNombre());
        System.out.print("Nuevo nombre (dejar vacío para conservar): ");
        String nombre = sc.nextLine();
        if (!nombre.isBlank()) {
            usuario.setNombre(nombre);
        }

        System.out.println("Apellido actual: " + usuario.getApellido());
        System.out.print("Nuevo apellido (dejar vacío para conservar): ");
        String apellido = sc.nextLine();
        if (!apellido.isBlank()) {
            usuario.setApellido(apellido);
        }

        System.out.println("Mail actual: " + usuario.getMail());
        System.out.print("Nuevo mail (dejar vacío para conservar): ");
        String mail = sc.nextLine();
        if (!mail.isBlank()) {
            if (usuarioRepo.buscarPorMail(mail).isPresent()) {
                System.out.println("Ya existe otro usuario con ese mail.");
                return;
            }
            usuario.setMail(mail);
        }

        System.out.println("Celular actual: " + usuario.getCelular());
        System.out.print("Nuevo celular (dejar vacío para conservar): ");
        String celular = sc.nextLine();
        if (!celular.isBlank()) {
            usuario.setCelular(celular);
        }

        System.out.print("Nueva contraseña (dejar vacío para conservar): ");
        String contraseña = sc.nextLine();
        if (!contraseña.isBlank()) {
            usuario.setContraseña(contraseña);
        }

        usuarioRepo.guardar(usuario);
        System.out.println("Usuario modificado.");
    }

    private static void bajaUsuario() {
        listarUsuarios();
        System.out.print("ID de usuario a eliminar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        boolean eliminado = usuarioRepo.eliminarLogico(id);
        if (eliminado) {
            System.out.println("Usuario dado de baja.");
        } else {
            System.out.println("Usuario no encontrado.");
        }
    }

    private static void buscarUsuarioPorMail() {
        System.out.print("Ingrese mail: ");
        String mail = sc.nextLine();

        Optional<Usuario> opt = usuarioRepo.buscarPorMail(mail);
        if (opt.isPresent()) {
            Usuario u = opt.get();
            System.out.println("ID: " + u.getId());
            System.out.println("Nombre: " + u.getNombre() + " " + u.getApellido());
            System.out.println("Mail: " + u.getMail());
            System.out.println("Celular: " + u.getCelular());
            System.out.println("Rol: " + u.getRol());
        } else {
            System.out.println("No existe usuario activo con ese mail.");
        }
    }

    private static void menuPedidos() {
        boolean volver = false;

        while (!volver) {
            System.out.println("\n===== PEDIDOS =====");
            System.out.println("1. Alta de pedido");
            System.out.println("2. Cambiar estado");
            System.out.println("3. Baja lógica");
            System.out.println("4. Listado");
            System.out.println("5. Pedidos por usuario");
            System.out.println("6. Pedidos por estado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            switch (op) {
                case "1":
                    altaPedido();
                    break;
                case "2":
                    cambiarEstadoPedido();
                    break;
                case "3":
                    bajaPedido();
                    break;
                case "4":
                    listarPedidos();
                    break;
                case "5":
                    pedidosPorUsuario();
                    break;
                case "6":
                    pedidosPorEstado();
                    break;
                case "0":
                    volver = true;
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
    }

    private static void listarPedidos() {
        List<Pedido> pedidos = pedidoRepo.listarActivos();
        if (pedidos.isEmpty()) {
            System.out.println("No hay pedidos.");
            return;
        }
        for (Pedido p : pedidos) {
            System.out.println("ID: " + p.getId() + " | Fecha: " + p.getFecha() +
                    " | Estado: " + p.getEstado() + " | Total: $" + p.getTotal());
        }
    }

    private static void altaPedido() {
        List<Usuario> usuarios = usuarioRepo.listarActivos();
        if (usuarios.isEmpty()) {
            System.out.println("No hay usuarios activos. Cree un usuario primero.");
            return;
        }

        System.out.println("\nUsuarios disponibles:");
        for (Usuario u : usuarios) {
            System.out.println(u.getId() + " - " + u.getNombre() + " " + u.getApellido() + " (" + u.getMail() + ")");
        }

        System.out.print("ID de usuario: ");
        Long usuarioId;
        try {
            usuarioId = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Usuario> optUsuario = usuarioRepo.buscarPorId(usuarioId);
        if (optUsuario.isEmpty()) {
            System.out.println("Usuario no encontrado.");
            return;
        }
        Usuario usuario = optUsuario.get();

        System.out.println("\nFormas de pago:");
        System.out.println("1. TARJETA");
        System.out.println("2. TRANSFERENCIA");
        System.out.println("3. EFECTIVO");
        System.out.print("Opción: ");

        FormaPago formaPago;
        String fpOpt = sc.nextLine();
        switch (fpOpt) {
            case "1":
                formaPago = FormaPago.TARJETA;
                break;
            case "2":
                formaPago = FormaPago.TRANSFERENCIA;
                break;
            case "3":
                formaPago = FormaPago.EFECTIVO;
                break;
            default:
                System.out.println("Opción inválida.");
                return;
        }

        List<Producto> productos = productoRepo.listarActivos();
        if (productos.isEmpty()) {
            System.out.println("No hay productos activos.");
            return;
        }

        List<Object[]> itemsTemp = new ArrayList<>();

        while (true) {
            System.out.println("\n--- Productos disponibles ---");
            for (Producto p : productos) {
                System.out.println(p.getId() + " - " + p.getNombre() + " | Stock: " + p.getStock() + " | Precio: $" + p.getPrecio());
            }

            System.out.print("ID de producto (0 para terminar): ");
            Long prodId;
            try {
                prodId = Long.parseLong(sc.nextLine());
                if (prodId == 0) break;
            } catch (NumberFormatException e) {
                System.out.println("ID inválido.");
                continue;
            }

            Optional<Producto> optProd = productoRepo.buscarPorId(prodId);
            if (optProd.isEmpty() || !optProd.get().getDisponible()) {
                System.out.println("Producto no disponible.");
                continue;
            }
            Producto producto = optProd.get();

            System.out.print("Cantidad: ");
            int cantidad;
            try {
                cantidad = Integer.parseInt(sc.nextLine());
                if (cantidad <= 0) {
                    System.out.println("La cantidad debe ser mayor a 0.");
                    continue;
                }
                if (cantidad > producto.getStock()) {
                    System.out.println("Stock insuficiente. Stock disponible: " + producto.getStock());
                    continue;
                }
            } catch (NumberFormatException e) {
                System.out.println("Cantidad inválida.");
                continue;
            }

            itemsTemp.add(new Object[]{producto, cantidad});
            System.out.println("Producto agregado.");
        }

        if (itemsTemp.isEmpty()) {
            System.out.println("El pedido debe tener al menos un producto.");
            return;
        }

        EntityManager em = null;
        EntityTransaction tx = null;
        try {
            em = JPAUtil.getEntityManagerFactory().createEntityManager();
            tx = em.getTransaction();
            tx.begin();

            Pedido pedido = Pedido.builder()
                    .fecha(LocalDate.now())
                    .estado(EstadoPedido.PENDIENTE)
                    .formaPago(formaPago)
                    .build();

            for (Object[] item : itemsTemp) {
                Producto p = (Producto) item[0];
                int cantidad = (int) item[1];

                Producto managedProd = em.find(Producto.class, p.getId());
                if (managedProd.getStock() < cantidad) {
                    throw new RuntimeException("Stock insuficiente para " + managedProd.getNombre());
                }

                managedProd.setStock(managedProd.getStock() - cantidad);

                pedido.addDetallePedido(cantidad, managedProd);
            }

            pedido.calcularTotal();

            Usuario managedUsuario =
                    em.find(Usuario.class, usuario.getId());
   
            managedUsuario.addPedido(pedido);

            em.merge(managedUsuario);

            tx.commit();

        System.out.println("\n✅ Pedido creado exitosamente!");
        System.out.println("ID: " + pedido.getId()); 
        System.out.println("Total: $" + pedido.getTotal());
        System.out.println("Fecha: " + pedido.getFecha());

        } catch (Exception e) {
            if (tx != null && tx.isActive()) tx.rollback();
            System.out.println("❌ Error al crear el pedido: " + e.getMessage());
        } finally {
            if (em != null) em.close();
        }
    }

    private static void cambiarEstadoPedido() {
        listarPedidos();
        System.out.print("ID de pedido: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        Optional<Pedido> opt = pedidoRepo.buscarPorId(id);
        if (opt.isEmpty() || opt.get().isEliminado()) {
            System.out.println("Pedido no encontrado.");
            return;
        }

        Pedido pedido = opt.get();
        System.out.println("Estado actual: " + pedido.getEstado());

        System.out.println("\nNuevo estado:");
        System.out.println("1. PENDIENTE");
        System.out.println("2. CONFIRMADO");
        System.out.println("3. TERMINADO");
        System.out.println("4. CANCELADO");
        System.out.print("Opción: ");

        String op = sc.nextLine();
        EstadoPedido nuevoEstado;
        switch (op) {
            case "1":
                nuevoEstado = EstadoPedido.PENDIENTE;
                break;
            case "2":
                nuevoEstado = EstadoPedido.CONFIRMADO;
                break;
            case "3":
                nuevoEstado = EstadoPedido.TERMINADO;
                break;
            case "4":
                nuevoEstado = EstadoPedido.CANCELADO;
                break;
            default:
                System.out.println("Opción inválida.");
                return;
        }

        pedido.setEstado(nuevoEstado);
        pedidoRepo.guardar(pedido);
        System.out.println("Estado actualizado a: " + nuevoEstado);
    }

    private static void bajaPedido() {
        listarPedidos();
        System.out.print("ID de pedido a eliminar: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        boolean eliminado = pedidoRepo.eliminarLogico(id);
        if (eliminado) {
            System.out.println("Pedido dado de baja.");
        } else {
            System.out.println("Pedido no encontrado.");
        }
    }

    private static void pedidosPorUsuario() {
        List<Usuario> usuarios = usuarioRepo.listarActivos();
        if (usuarios.isEmpty()) {
            System.out.println("No hay usuarios activos.");
            return;
        }

        System.out.println("\nUsuarios:");
        for (Usuario u : usuarios) {
            System.out.println(u.getId() + " - " + u.getNombre() + " " + u.getApellido());
        }

        System.out.print("ID de usuario: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        List<Pedido> pedidos = pedidoRepo.buscarPorUsuario(id);
        if (pedidos.isEmpty()) {
            System.out.println("Este usuario no tiene pedidos.");
            return;
        }

        for (Pedido p : pedidos) {
            System.out.println("ID: " + p.getId() + " | Fecha: " + p.getFecha() +
                    " | Estado: " + p.getEstado() + " | Total: $" + p.getTotal());
        }
    }

    private static void pedidosPorEstado() {
        System.out.println("\nEstados:");
        System.out.println("1. PENDIENTE");
        System.out.println("2. CONFIRMADO");
        System.out.println("3. TERMINADO");
        System.out.println("4. CANCELADO");
        System.out.print("Opción: ");

        String op = sc.nextLine();
        EstadoPedido estado;
        switch (op) {
            case "1":
                estado = EstadoPedido.PENDIENTE;
                break;
            case "2":
                estado = EstadoPedido.CONFIRMADO;
                break;
            case "3":
                estado = EstadoPedido.TERMINADO;
                break;
            case "4":
                estado = EstadoPedido.CANCELADO;
                break;
            default:
                System.out.println("Opción inválida.");
                return;
        }

        List<Pedido> pedidos = pedidoRepo.buscarPorEstado(estado);
        if (pedidos.isEmpty()) {
            System.out.println("No hay pedidos con estado " + estado);
            return;
        }

        for (Pedido p : pedidos) {
            System.out.println("ID: " + p.getId() + " | Fecha: " + p.getFecha() + " | Total: $" + p.getTotal());
        }
    }

    private static void menuReportes() {
        boolean volver = false;

        while (!volver) {
            System.out.println("\n===== REPORTES =====");
            System.out.println("1. Productos por categoría");
            System.out.println("2. Pedidos por usuario");
            System.out.println("3. Pedidos por estado");
            System.out.println("4. Total facturado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            switch (op) {
                case "1":
                    productosPorCategoria();
                    break;
                case "2":
                    pedidosPorUsuarioReporte();
                    break;
                case "3":
                    pedidosPorEstadoReporte();
                    break;
                case "4":
                    totalFacturado();
                    break;
                case "0":
                    volver = true;
                    break;
                default:
                    System.out.println("Opción inválida.");
            }
        }
    }

    private static void productosPorCategoria() {
        List<Categoria> categorias = categoriaRepo.listarActivos();
        if (categorias.isEmpty()) {
            System.out.println("No hay categorías.");
            return;
        }

        System.out.println("\nCategorías:");
        for (Categoria c : categorias) {
            System.out.println(c.getId() + " - " + c.getNombre());
        }

        System.out.print("ID de categoría: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        List<Producto> productos = productoRepo.buscarPorCategoria(id);
        if (productos.isEmpty()) {
            System.out.println("No hay productos en esta categoría.");
            return;
        }

        for (Producto p : productos) {
            System.out.println("ID: " + p.getId() + " | Nombre: " + p.getNombre() +
                    " | Precio: $" + p.getPrecio() + " | Stock: " + p.getStock());
        }
    }

    private static void pedidosPorUsuarioReporte() {
        List<Usuario> usuarios = usuarioRepo.listarActivos();
        if (usuarios.isEmpty()) {
            System.out.println("No hay usuarios activos.");
            return;
        }

        System.out.println("\nUsuarios:");
        for (Usuario u : usuarios) {
            System.out.println(u.getId() + " - " + u.getNombre() + " " + u.getApellido());
        }

        System.out.print("ID de usuario: ");
        Long id;
        try {
            id = Long.parseLong(sc.nextLine());
        } catch (NumberFormatException e) {
            System.out.println("ID inválido.");
            return;
        }

        List<Pedido> pedidos = pedidoRepo.buscarPorUsuario(id);
        if (pedidos.isEmpty()) {
            System.out.println("Este usuario no tiene pedidos.");
            return;
        }

        for (Pedido p : pedidos) {
            System.out.println("ID: " + p.getId() + " | Fecha: " + p.getFecha() +
                    " | Estado: " + p.getEstado() + " | Total: $" + p.getTotal());
        }
    }

    private static void pedidosPorEstadoReporte() {
        System.out.println("\nEstados:");
        System.out.println("1. PENDIENTE");
        System.out.println("2. CONFIRMADO");
        System.out.println("3. TERMINADO");
        System.out.println("4. CANCELADO");
        System.out.print("Opción: ");

        String op = sc.nextLine();
        EstadoPedido estado;
        switch (op) {
            case "1":
                estado = EstadoPedido.PENDIENTE;
                break;
            case "2":
                estado = EstadoPedido.CONFIRMADO;
                break;
            case "3":
                estado = EstadoPedido.TERMINADO;
                break;
            case "4":
                estado = EstadoPedido.CANCELADO;
                break;
            default:
                System.out.println("Opción inválida.");
                return;
        }

        List<Pedido> pedidos = pedidoRepo.buscarPorEstado(estado);
        if (pedidos.isEmpty()) {
            System.out.println("No hay pedidos con estado " + estado);
            return;
        }

        for (Pedido p : pedidos) {
            System.out.println("ID: " + p.getId() + " | Fecha: " + p.getFecha() +
                    " | Usuario: (ver detalles) | Total: $" + p.getTotal());
        }
    }

    private static void totalFacturado() {
        List<Pedido> pedidosTerminados = pedidoRepo.buscarPorEstado(EstadoPedido.TERMINADO);
        double total = pedidosTerminados.stream()
                .mapToDouble(Pedido::getTotal)
                .sum();

        System.out.printf(Locale.US, "💰 Total facturado: $%.2f%n", total);
    }
}