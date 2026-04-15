-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 16-04-2026 a las 00:38:01
-- Versión del servidor: 10.4.27-MariaDB
-- Versión de PHP: 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `sipgidb`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `idCategoria` int(11) NOT NULL,
  `nombreCategoria` varchar(100) NOT NULL,
  `descripcionCategoria` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`idCategoria`, `nombreCategoria`, `descripcionCategoria`) VALUES
(1, 'Señalización Preventiva', 'Advertencias que alertan al conductor sobre condiciones peligrosas o cambios en el camino.'),
(2, 'Señalización Restrictiva', 'Indican prohibiciones o limitaciones que deben respetarse obligatoriamente.'),
(3, 'Señalización Informativa', 'Proporcionan información útil sobre destinos, servicios o distancias.'),
(4, 'Señalización de Obras', 'Indican zonas de construcción o mantenimiento para prevenir accidentes.');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_movimiento`
--

CREATE TABLE `detalle_movimiento` (
  `idDetalle` int(11) NOT NULL,
  `idMovimiento` int(11) DEFAULT NULL,
  `idInsumo` int(11) DEFAULT NULL,
  `cantidad` int(11) DEFAULT NULL,
  `fechaAgregado` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_movimiento`
--

INSERT INTO `detalle_movimiento` (`idDetalle`, `idMovimiento`, `idInsumo`, `cantidad`, `fechaAgregado`) VALUES
(1, 1, 6, 1, '2026-04-13 20:21:23'),
(2, 1, 7, 2, '2026-04-13 20:21:23'),
(3, 1, 7, 8, '2026-04-13 20:22:00'),
(4, 2, 6, 6, '2026-04-14 09:41:29'),
(5, 4, 6, 10, '2026-04-14 14:32:18'),
(6, 4, 6, 1, '2026-04-14 14:34:13'),
(7, 4, 7, 1, '2026-04-14 14:43:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `insumos`
--

CREATE TABLE `insumos` (
  `idInsumo` int(11) NOT NULL,
  `codigoInsumo` varchar(50) NOT NULL,
  `nombreInsumo` varchar(150) NOT NULL,
  `descripcionInsumo` text DEFAULT NULL,
  `stockActualInsumo` int(11) DEFAULT 0,
  `stockMinimoInsumo` int(11) DEFAULT 0,
  `estadoInsumo` tinyint(1) DEFAULT 1,
  `idTipoInsumo` int(11) DEFAULT NULL,
  `idUnidadMedida` int(11) DEFAULT NULL,
  `idCategoria` int(11) DEFAULT NULL,
  `imagenInsumo` varchar(255) DEFAULT NULL,
  `idProveedor` int(11) DEFAULT NULL,
  `activo` tinyint(4) DEFAULT 1
) ;

--
-- Volcado de datos para la tabla `insumos`
--

INSERT INTO `insumos` (`idInsumo`, `codigoInsumo`, `nombreInsumo`, `descripcionInsumo`, `stockActualInsumo`, `stockMinimoInsumo`, `estadoInsumo`, `idTipoInsumo`, `idUnidadMedida`, `idCategoria`, `imagenInsumo`, `idProveedor`, `activo`) VALUES
(6, 'SV0011', 'Curva proxima', 'Curva peligrosa', 1, 10, 1, 2, 4, 1, '1776133098922-curvaPeligrosa.png', 1, 0),
(7, 'SV002', 'Zona escolar', 'Zona escolar', 9, 10, 1, 2, 4, 1, '1776133162166-zonaEscolar.jpeg', 2, 1),
(8, 'SV003', 'No estacionarse', 'No estacionarse', 20, 10, 1, 2, 4, 2, '1776133226113-noEstacionar.jpeg', 2, 0),
(9, 'SV271', 'cartel Semaforo', 'cartel semaforo', 10, 10, 1, 2, 2, 1, '1776198397435-senalSemaforo.jpeg', 1, 0),
(10, 'SV10', 'Curva proxima', 'Curva prueba', 10, 10, 1, 1, 4, 2, '1776276151139-senalSemaforo.jpeg', 2, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `movimientos`
--

CREATE TABLE `movimientos` (
  `idMovimiento` int(11) NOT NULL,
  `folio` varchar(50) DEFAULT NULL,
  `cliente` varchar(150) DEFAULT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `idUsuario` int(11) DEFAULT NULL,
  `fecha` datetime DEFAULT current_timestamp(),
  `activo` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `movimientos`
--

INSERT INTO `movimientos` (`idMovimiento`, `folio`, `cliente`, `telefono`, `idUsuario`, `fecha`, `activo`) VALUES
(1, 'AY12', 'Jose Gomez', '2121789211', 1, '2026-04-13 20:21:06', 1),
(2, 'AY13', 'Sebastian Sanchez', '8888888888', 2, '2026-04-14 09:32:06', 1),
(3, 'bhbh', 'hbhb', '8888899000', 2, '2026-04-14 09:49:37', 0),
(4, 'AY99', 'Jose torres', '1010910111', 2, '2026-04-14 14:32:06', 0),
(5, 'AY20', 'Saul Hernandez', '8991289012', 2, '2026-04-15 12:09:55', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `movimientosinventario`
--

CREATE TABLE `movimientosinventario` (
  `idMovimientoInventario` int(11) NOT NULL,
  `tipoMovimientoInventario` enum('entrada','salida') NOT NULL,
  `cantidadMovimientoInventario` int(11) NOT NULL,
  `fechaMovimientoInventario` datetime DEFAULT current_timestamp(),
  `observacionesMovimientoInventario` text DEFAULT NULL,
  `idInsumo` int(11) DEFAULT NULL,
  `idUsuario` int(11) DEFAULT NULL,
  `idMovimiento` int(11) DEFAULT NULL,
  `idProveedor` int(11) DEFAULT NULL,
  `imagenInsumo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `movimientosinventario`
--

INSERT INTO `movimientosinventario` (`idMovimientoInventario`, `tipoMovimientoInventario`, `cantidadMovimientoInventario`, `fechaMovimientoInventario`, `observacionesMovimientoInventario`, `idInsumo`, `idUsuario`, `idMovimiento`, `idProveedor`, `imagenInsumo`) VALUES
(1, 'salida', 1, '2026-04-13 20:21:23', 'Salida por movimiento ID 1', 6, 1, NULL, NULL, NULL),
(2, 'salida', 2, '2026-04-13 20:21:23', 'Salida por movimiento ID 1', 7, 1, NULL, NULL, NULL),
(3, 'salida', 8, '2026-04-13 20:22:00', 'Salida por movimiento ID 1', 7, 1, NULL, NULL, NULL),
(4, 'salida', 6, '2026-04-14 09:41:29', 'Salida por movimiento ID 2', 6, 1, NULL, NULL, NULL),
(5, 'salida', 10, '2026-04-14 14:32:18', 'Salida por movimiento ID 4', 6, 1, NULL, NULL, NULL),
(6, 'salida', 1, '2026-04-14 14:34:13', 'Salida por movimiento ID 4', 6, 1, NULL, NULL, NULL),
(7, 'salida', 1, '2026-04-14 14:43:03', 'Salida por movimiento ID 4', 7, 1, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedores`
--

CREATE TABLE `proveedores` (
  `idProveedor` int(11) NOT NULL,
  `codigoProveedor` varchar(50) NOT NULL,
  `nombreProveedor` varchar(100) NOT NULL,
  `apellidoPaternoProveedor` varchar(100) NOT NULL,
  `apellidoMaternoProveedor` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `proveedores`
--

INSERT INTO `proveedores` (`idProveedor`, `codigoProveedor`, `nombreProveedor`, `apellidoPaternoProveedor`, `apellidoMaternoProveedor`) VALUES
(1, 'PRV001', 'Juan Carlos ', 'Hernández ', 'López'),
(2, 'PRV002', 'María Fernanda ', 'García ', 'Ruiz'),
(3, 'PRV003', 'Luis Alberto ', 'Martínez ', 'Torres');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `idRol` int(11) NOT NULL,
  `nombreRol` varchar(50) NOT NULL,
  `descripcionRol` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`idRol`, `nombreRol`, `descripcionRol`) VALUES
(1, 'Acceso completo', 'Administrador del sistema'),
(2, 'Bajas y lectura', 'Puede registrar salidas'),
(3, 'Solo lectura', 'Solo consulta');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipoinsumo`
--

CREATE TABLE `tipoinsumo` (
  `idTipoInsumo` int(11) NOT NULL,
  `nombreTipoInsumo` varchar(50) NOT NULL,
  `descripcionTipoInsumo` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `tipoinsumo`
--

INSERT INTO `tipoinsumo` (`idTipoInsumo`, `nombreTipoInsumo`, `descripcionTipoInsumo`) VALUES
(1, 'Señalamiento Horizontal', NULL),
(2, 'Señalamiento Vertical', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tokens`
--

CREATE TABLE `tokens` (
  `id` int(11) NOT NULL,
  `token` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `unidadesmedida`
--

CREATE TABLE `unidadesmedida` (
  `idUnidadMedida` int(11) NOT NULL,
  `nombreUnidadMedida` varchar(50) NOT NULL,
  `abreviaturaUnidadMedida` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `unidadesmedida`
--

INSERT INTO `unidadesmedida` (`idUnidadMedida`, `nombreUnidadMedida`, `abreviaturaUnidadMedida`) VALUES
(1, 'Kilogramo', 'Kg'),
(2, 'Litro', 'L'),
(3, 'Metro', 'M'),
(4, 'Pieza', 'Pz'),
(5, 'Caja', 'Cj');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `idUsuario` int(11) NOT NULL,
  `nombreUsuario` varchar(100) NOT NULL,
  `correoUsuario` varchar(100) DEFAULT NULL,
  `passwordUsuario` varchar(255) NOT NULL,
  `estadoUsuario` tinyint(1) DEFAULT 1,
  `idRol` int(11) DEFAULT NULL,
  `apellidoPaterno` varchar(100) DEFAULT NULL,
  `apellidoMaterno` varchar(100) DEFAULT NULL,
  `fechaNacimiento` date DEFAULT NULL,
  `telefono` varchar(10) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`idUsuario`, `nombreUsuario`, `correoUsuario`, `passwordUsuario`, `estadoUsuario`, `idRol`, `apellidoPaterno`, `apellidoMaterno`, `fechaNacimiento`, `telefono`) VALUES
(1, 'Isaac', 'isaac@mail.com', '$2b$10$YSP.20NV2v6oXxqUXajgUOAen/mBnJtv9OqJTl21nokvoS6qiWjxi', 1, 1, 'Tavares', 'Ponce', '2006-06-29', '4493455434'),
(2, 'admin', 'admin@mail.com', '$2b$10$GMJreLkDPi.EclCT376CcemT3Oe4z4RvT0y5uiTYL8zOElUfmZMpW', 1, 1, 'admin', 'admin', '2026-04-14', '1111111111'),
(3, 'bajas y lecturas', 'bajasylecturas@mail.com', '$2b$10$xeK3rgaMFGFl7XTuiQlCtOO.scYaFw4Y5gHym6INzc13R1wBKNVba', 1, 2, 'bajas ', 'lecturas', '2026-04-14', '2222222222'),
(4, 'lectura', 'lectura@mail.com', '$2b$10$C8HN..qlH3IPZda.Vnz2g.VAC4X.4GEC9RIKRfxL5Eu.bS3QodFtq', 1, 3, 'lectura', 'lectura', '2026-04-14', '3333333333');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`idCategoria`),
  ADD UNIQUE KEY `nombreCategoria` (`nombreCategoria`);

--
-- Indices de la tabla `detalle_movimiento`
--
ALTER TABLE `detalle_movimiento`
  ADD PRIMARY KEY (`idDetalle`),
  ADD KEY `idMovimiento` (`idMovimiento`),
  ADD KEY `idInsumo` (`idInsumo`);

--
-- Indices de la tabla `insumos`
--
ALTER TABLE `insumos`
  ADD PRIMARY KEY (`idInsumo`),
  ADD UNIQUE KEY `codigoInsumo` (`codigoInsumo`),
  ADD UNIQUE KEY `codigoInsumo_2` (`codigoInsumo`),
  ADD KEY `idUnidadMedida` (`idUnidadMedida`),
  ADD KEY `idxCodigoInsumo` (`codigoInsumo`),
  ADD KEY `idxNombreInsumo` (`nombreInsumo`),
  ADD KEY `idxTipoInsumo` (`idTipoInsumo`),
  ADD KEY `fkCategoria` (`idCategoria`),
  ADD KEY `fkProveedor` (`idProveedor`);

--
-- Indices de la tabla `movimientos`
--
ALTER TABLE `movimientos`
  ADD PRIMARY KEY (`idMovimiento`),
  ADD KEY `idUsuario` (`idUsuario`);

--
-- Indices de la tabla `movimientosinventario`
--
ALTER TABLE `movimientosinventario`
  ADD PRIMARY KEY (`idMovimientoInventario`),
  ADD KEY `idxMovimientoInsumo` (`idInsumo`),
  ADD KEY `idxFechaMovimiento` (`fechaMovimientoInventario`),
  ADD KEY `idxUsuarioMovimiento` (`idUsuario`),
  ADD KEY `fk_mov_proveedor` (`idProveedor`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`idProveedor`),
  ADD UNIQUE KEY `codigoProveedor` (`codigoProveedor`),
  ADD UNIQUE KEY `codigoProveedor_2` (`codigoProveedor`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`idRol`);

--
-- Indices de la tabla `tipoinsumo`
--
ALTER TABLE `tipoinsumo`
  ADD PRIMARY KEY (`idTipoInsumo`);

--
-- Indices de la tabla `tokens`
--
ALTER TABLE `tokens`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `unidadesmedida`
--
ALTER TABLE `unidadesmedida`
  ADD PRIMARY KEY (`idUnidadMedida`),
  ADD UNIQUE KEY `nombreUnidadMedida` (`nombreUnidadMedida`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`idUsuario`),
  ADD UNIQUE KEY `correoUsuario` (`correoUsuario`),
  ADD KEY `idRol` (`idRol`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `idCategoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `detalle_movimiento`
--
ALTER TABLE `detalle_movimiento`
  MODIFY `idDetalle` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `insumos`
--
ALTER TABLE `insumos`
  MODIFY `idInsumo` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `movimientos`
--
ALTER TABLE `movimientos`
  MODIFY `idMovimiento` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `movimientosinventario`
--
ALTER TABLE `movimientosinventario`
  MODIFY `idMovimientoInventario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  MODIFY `idProveedor` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `idRol` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `tipoinsumo`
--
ALTER TABLE `tipoinsumo`
  MODIFY `idTipoInsumo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `tokens`
--
ALTER TABLE `tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `unidadesmedida`
--
ALTER TABLE `unidadesmedida`
  MODIFY `idUnidadMedida` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `idUsuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalle_movimiento`
--
ALTER TABLE `detalle_movimiento`
  ADD CONSTRAINT `detalle_movimiento_ibfk_1` FOREIGN KEY (`idMovimiento`) REFERENCES `movimientos` (`idMovimiento`),
  ADD CONSTRAINT `detalle_movimiento_ibfk_2` FOREIGN KEY (`idInsumo`) REFERENCES `insumos` (`idInsumo`);

--
-- Filtros para la tabla `insumos`
--
ALTER TABLE `insumos`
  ADD CONSTRAINT `fkCategoria` FOREIGN KEY (`idCategoria`) REFERENCES `categorias` (`idCategoria`),
  ADD CONSTRAINT `fkProveedor` FOREIGN KEY (`idProveedor`) REFERENCES `proveedores` (`idProveedor`),
  ADD CONSTRAINT `insumos_ibfk_1` FOREIGN KEY (`idTipoInsumo`) REFERENCES `tipoinsumo` (`idTipoInsumo`),
  ADD CONSTRAINT `insumos_ibfk_2` FOREIGN KEY (`idUnidadMedida`) REFERENCES `unidadesmedida` (`idUnidadMedida`);

--
-- Filtros para la tabla `movimientos`
--
ALTER TABLE `movimientos`
  ADD CONSTRAINT `movimientos_ibfk_1` FOREIGN KEY (`idUsuario`) REFERENCES `usuarios` (`idUsuario`);

--
-- Filtros para la tabla `movimientosinventario`
--
ALTER TABLE `movimientosinventario`
  ADD CONSTRAINT `fk_mov_proveedor` FOREIGN KEY (`idProveedor`) REFERENCES `proveedores` (`idProveedor`),
  ADD CONSTRAINT `movimientosinventario_ibfk_1` FOREIGN KEY (`idInsumo`) REFERENCES `insumos` (`idInsumo`),
  ADD CONSTRAINT `movimientosinventario_ibfk_2` FOREIGN KEY (`idUsuario`) REFERENCES `usuarios` (`idUsuario`);

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`idRol`) REFERENCES `roles` (`idRol`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
