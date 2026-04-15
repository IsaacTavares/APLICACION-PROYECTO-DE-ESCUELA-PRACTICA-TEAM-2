-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 05-04-2026 a las 01:19:10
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
(6, 'Señalización vial', 'Descripción vial'),
(7, 'Seguridad vial', 'Descripción vial'),
(8, 'Señalización restrictiva', 'Descripción restrictiva'),
(10, 'prueba', 'holass');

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
(1, 14, 93, 9, '2026-04-03 17:04:20'),
(2, 14, 93, 9, '2026-04-03 17:04:20'),
(3, 14, 96, 0, '2026-04-03 17:04:20'),
(4, 16, 93, 10, '2026-04-03 17:04:20'),
(5, 16, 93, 20, '2026-04-03 17:04:20'),
(6, 14, 95, 15, '2026-04-03 17:06:01'),
(7, 14, 93, 90, '2026-04-04 13:43:26'),
(8, 19, 96, 0, '2026-04-04 16:22:11'),
(9, 19, 96, 10, '2026-04-04 16:22:19'),
(10, 19, 102, 2, '2026-04-04 16:25:40');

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
  `idProveedor` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `insumos`
--

INSERT INTO `insumos` (`idInsumo`, `codigoInsumo`, `nombreInsumo`, `descripcionInsumo`, `stockActualInsumo`, `stockMinimoInsumo`, `estadoInsumo`, `idTipoInsumo`, `idUnidadMedida`, `idCategoria`, `imagenInsumo`, `idProveedor`) VALUES
(93, 'SV2', 'Boya', 'jkjnm', 591, 300, 1, 1, 1, 7, '1774976971015-boya.jpeg', 3),
(95, 'SV3', 'Pintura', 'Descripción', 28, 10, 1, 1, 3, 6, '1774977128517-pintura.jpeg', NULL),
(96, 'SV4', 'Alto', 'Descripción alto', 9, 10, 1, 2, 1, 8, '1774977226408-alto.webp', NULL),
(98, 'knoi876898', 'hola', 'no se solo es un producto de prueba', 103, 345, 1, 2, 2, 7, '1775049601540-Alta admin.png', NULL),
(100, 'SV86', 'Pedro Paramo', 'El perro volador', 5, 3, 1, 1, 1, 7, '1775064679915-vial1.jpeg', NULL),
(102, 'i908', 'jjsjaj', 'jdjsjs', 17, 10, 1, 1, 1, 6, '1775153146614-visibility_off_100dp_666666_FILL0_wght400_GRAD0_opsz48.png', 3);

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
  `fecha` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `movimientos`
--

INSERT INTO `movimientos` (`idMovimiento`, `folio`, `cliente`, `telefono`, `idUsuario`, `fecha`) VALUES
(14, 'yuuyh', 'ghgh', '7877', 1, '2026-04-03 12:05:29'),
(16, 'bnh', '788', '8989', 1, '2026-04-03 15:06:10'),
(17, '898', 'jgh', '6787', 1, '2026-04-04 09:06:21'),
(18, 'ioiui', 'hihj', '89789', 1, '2026-04-04 09:14:57'),
(19, 'uiyu', 'uyu', '897898', 19, '2026-04-04 16:21:43');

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
  `idMovimiento` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `movimientosinventario`
--

INSERT INTO `movimientosinventario` (`idMovimientoInventario`, `tipoMovimientoInventario`, `cantidadMovimientoInventario`, `fechaMovimientoInventario`, `observacionesMovimientoInventario`, `idInsumo`, `idUsuario`, `idMovimiento`) VALUES
(1, 'entrada', 90, '2026-04-04 13:42:03', 'Entrada manual de stock', 93, 1, NULL),
(2, 'salida', 90, '2026-04-04 13:43:26', 'Salida por movimiento ID 14', 93, 1, NULL),
(3, 'entrada', 20, '2026-04-04 16:16:26', 'Entrada manual de stock', 93, 1, NULL),
(4, 'entrada', 10, '2026-04-04 16:18:56', 'Entrada manual de stock', 93, 1, NULL),
(5, 'entrada', 80, '2026-04-04 16:19:56', 'Entrada manual de stock', 98, 1, NULL),
(6, 'salida', 0, '2026-04-04 16:22:11', 'Salida por movimiento ID 19', 96, 1, NULL),
(7, 'salida', 10, '2026-04-04 16:22:19', 'Salida por movimiento ID 19', 96, 1, NULL),
(8, 'salida', 2, '2026-04-04 16:25:40', 'Salida por movimiento ID 19', 102, 1, NULL);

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
(3, 'pp', 'prueba', 'prueba', 'prueba');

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
(2, 'Señalamiento Vertical', NULL),
(3, 'Señalamiento Horizontal', NULL),
(4, 'Señalamiento Vertical', NULL);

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
(1, 'Pieza', 'pz'),
(2, 'Metro', 'm'),
(3, 'Litro', 'L');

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
(17, 'prueba', 'prueba@mail.com', '$2b$10$iIISaZgBkn2mp6fRsaX.QOkzkqsORrJenvMQzMG5sDFKhfMRHptl6', 1, 2, 'prueba', 'prueba', '2026-03-31', '8987666666'),
(18, 'lectura', 'lectura@mail.com', '$2b$10$TRFCxSGzPwC40MHxliF7ee.AmTRr75408SeXsHMHmJm8U3R19p5oK', 1, 3, 'lectura', 'lectura', '2026-03-31', '7888888888'),
(19, 'prueba33', 'prueba3@mail.com', '$2b$10$LL19cBf8rmYZTzFCcd0NNOBqFhFK5wLQqkjw/cveXJTyr8JvfnFgC', 1, 1, 'pp', 'pp', '2010-02-02', '7878888888');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`idCategoria`);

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
  ADD KEY `idxUsuarioMovimiento` (`idUsuario`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`idProveedor`),
  ADD UNIQUE KEY `codigoProveedor` (`codigoProveedor`);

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
-- Indices de la tabla `unidadesmedida`
--
ALTER TABLE `unidadesmedida`
  ADD PRIMARY KEY (`idUnidadMedida`);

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
  MODIFY `idCategoria` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `detalle_movimiento`
--
ALTER TABLE `detalle_movimiento`
  MODIFY `idDetalle` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `insumos`
--
ALTER TABLE `insumos`
  MODIFY `idInsumo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT de la tabla `movimientos`
--
ALTER TABLE `movimientos`
  MODIFY `idMovimiento` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `movimientosinventario`
--
ALTER TABLE `movimientosinventario`
  MODIFY `idMovimientoInventario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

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
  MODIFY `idTipoInsumo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `unidadesmedida`
--
ALTER TABLE `unidadesmedida`
  MODIFY `idUnidadMedida` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `idUsuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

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
