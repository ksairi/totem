-- MySQL dump 10.13  Distrib 8.0.15, for osx10.14 (x86_64)
--
-- Host: localhost    Database: totem
-- ------------------------------------------------------
-- Server version	8.0.15

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
SET NAMES utf8mb4 ;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `aderezo`
--

DROP TABLE IF EXISTS `aderezo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `aderezo`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `aderezo`
--

LOCK TABLES `aderezo` WRITE;
/*!40000 ALTER TABLE `aderezo` DISABLE KEYS */;
INSERT INTO `
aderezo`
VALUES
  (1, 'Kechup', 0, NULL),
  (2, 'Mayonesa', 1, NULL),
  (3, 'Mostaza', 2, NULL),
  (4, 'Sin aderezo', 3, NULL);
/*!40000 ALTER TABLE `aderezo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `agregado`
--

DROP TABLE IF EXISTS `agregado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `agregado`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  `paraTablet` tinyint
(1) DEFAULT NULL,
  `paraTotem` tinyint
(1) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agregado`
--

LOCK TABLES `agregado` WRITE;
/*!40000 ALTER TABLE `agregado` DISABLE KEYS */;
INSERT INTO `
agregado`
VALUES
  (1, 'PALTA', 0, 50, 1, 1),
  (2, 'GRUYERE CASERO', 1, 50, 1, 1),
  (3, 'EXTRA QUESO', 2, 100, 1, 1),
  (4, 'CHIMI', 3, 40, 1, 1),
  (5, 'QUESO CHEDAR', 4, 40, 1, 1),
  (6, 'SALSA PICANTE', 4, 40, 1, 1),
  (7, 'NORMALES', 0, NULL, 1, 1),
  (8, 'CHEDAR', 1, 40, 1, 1),
  (9, 'CON HUEVO', 2, 40, 1, 1),
  (10, 'PROVENZAL', 3, 40, 1, 1),
  (11, 'PROVOLONE', 4, NULL, 1, 1),
  (12, 'ROQUEFORT', 5, 70, 1, 1),
  (13, 'PICANTES', 6, NULL, 1, 1);
/*!40000 ALTER TABLE `agregado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bebida`
--

DROP TABLE IF EXISTS `bebida`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `bebida`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  `bebidaTipoId` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`),
  KEY `bebidaTipoId`
(`bebidaTipoId`),
  CONSTRAINT `bebida_ibfk_1` FOREIGN KEY
(`bebidaTipoId`) REFERENCES `bebida_tipo`
(`id`) ON
DELETE
SET NULL
ON
UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET
=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bebida`
--

LOCK TABLES `bebida` WRITE;
/*!40000 ALTER TABLE `bebida` DISABLE KEYS */;
INSERT INTO `
bebida`
VALUES
  (1, 'LICUADO DE BANANA', 1, 0, 50, 1),
  (2, 'QUILMES', 1, 1, NULL, 2),
  (3, 'COCA COLA', 1, 2, NULL, 3),
  (4, 'VINO TORO', 1, 3, NULL, 4),
  (5, 'COCA LIGHT', 1, 5, NULL, 3),
  (6, 'COCA ZERO', 1, 5, NULL, 3),
  (7, 'FANTA', 1, 5, NULL, 3),
  (8, 'PASO DE LOS TOROS', 1, 5, NULL, 3),
  (9, 'SWEPPES', 1, 5, NULL, 3),
  (10, 'SPRITE', 1, 5, NULL, 3);
/*!40000 ALTER TABLE `bebida` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bebida_tamanio`
--

DROP TABLE IF EXISTS `bebida_tamanio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `bebida_tamanio`
(
  `bebidaId` int
(11) NOT NULL,
  `tamanioId` int
(11) NOT NULL,
  `precio` float DEFAULT NULL,
  PRIMARY KEY
(`bebidaId`,`tamanioId`),
  KEY `tamanioId`
(`tamanioId`),
  CONSTRAINT `bebida_tamanio_ibfk_1` FOREIGN KEY
(`bebidaId`) REFERENCES `bebida`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `bebida_tamanio_ibfk_2` FOREIGN KEY
(`tamanioId`) REFERENCES `tamanio`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bebida_tamanio`
--

LOCK TABLES `bebida_tamanio` WRITE;
/*!40000 ALTER TABLE `bebida_tamanio` DISABLE KEYS */;
INSERT INTO `
bebida_tamanio`
VALUES
  (3, 1, 50),
  (3, 2, 70),
  (3, 3, 90),
  (3, 4, 100),
  (3, 5, 120),
  (3, 6, 140),
  (3, 7, 160),
  (3, 8, 180);
/*!40000 ALTER TABLE `bebida_tamanio` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bebida_tipo`
--

DROP TABLE IF EXISTS `bebida_tipo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `bebida_tipo`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bebida_tipo`
--

LOCK TABLES `bebida_tipo` WRITE;
/*!40000 ALTER TABLE `bebida_tipo` DISABLE KEYS */;
INSERT INTO `
bebida_tipo`
VALUES
  (1, 'LICUADO', 1, 2),
  (2, 'CERVEZA', 1, 1),
  (3, 'GASEOSA', 1, 0),
  (4, 'VINO', 1, 3),
  (5, 'AGUA', 1, 0),
  (6, 'SIN BEBIDA', 1, 6);
/*!40000 ALTER TABLE `bebida_tipo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `destacado`
--

DROP TABLE IF EXISTS `destacado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `destacado`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `grupoProductoId` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`),
  KEY `grupoProductoId`
(`grupoProductoId`),
  CONSTRAINT `destacado_ibfk_1` FOREIGN KEY
(`grupoProductoId`) REFERENCES `grupoproducto`
(`id`) ON
DELETE
SET NULL
ON
UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET
=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `destacado`
--

LOCK TABLES `destacado` WRITE;
/*!40000 ALTER TABLE `destacado` DISABLE KEYS */;
INSERT INTO `
destacado`
VALUES
  (1, 'destacado1', 1, 1, 3),
  (2, 'destacado2', 1, 2, 2),
  (3, 'destacado3', 1, 3, 2),
  (4, 'destacado4', 0, 4, 2),
  (5, 'destacado1', 0, 1, 3),
  (6, 'destacado2', 0, 2, 2),
  (7, 'destacado3', 0, 3, 2);
/*!40000 ALTER TABLE `destacado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `forma_de_pago`
--

DROP TABLE IF EXISTS `forma_de_pago`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `forma_de_pago`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `forma_de_pago`
--

LOCK TABLES `forma_de_pago` WRITE;
/*!40000 ALTER TABLE `forma_de_pago` DISABLE KEYS */;
INSERT INTO `
forma_de_pago`
VALUES
  (1, 'Efectivo al retirar Pedido', 1, 1),
  (2, 'Tarjeta de credito/debito', 1, 2),
  (3, 'QR MercadoPago', 1, 2);
/*!40000 ALTER TABLE `forma_de_pago` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `grupoproducto`
--

DROP TABLE IF EXISTS `grupoproducto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `grupoproducto`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `grupoproducto`
--

LOCK TABLES `grupoproducto` WRITE;
/*!40000 ALTER TABLE `grupoproducto` DISABLE KEYS */;
INSERT INTO `
grupoproducto`
VALUES
  (1, 'PANCHOS', 1, 0),
  (2, 'SANDWICHES', 1, 1),
  (3, 'PROVO AL PLATO', 1, 2),
  (4, 'POSTRES', 1, 3),
  (5, 'HELADOS', 1, 4);
/*!40000 ALTER TABLE `grupoproducto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `papasfritas`
--

DROP TABLE IF EXISTS `papasfritas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `papasfritas`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `papasfritas`
--

LOCK TABLES `papasfritas` WRITE;
/*!40000 ALTER TABLE `papasfritas` DISABLE KEYS */;
INSERT INTO `
papasfritas`
VALUES
  (1, 'PAPAS CHICAS', 1, 0, 50),
  (2, 'PAPAS MEDIANAS', 1, 1, 50),
  (3, 'PAPAS GRANDES', 1, 2, 100);
/*!40000 ALTER TABLE `papasfritas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `papasfritas_agregado`
--

DROP TABLE IF EXISTS `papasfritas_agregado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `papasfritas_agregado`
(
  `papasfritaId` int
(11) NOT NULL,
  `agregadoId` int
(11) NOT NULL,
  PRIMARY KEY
(`papasfritaId`,`agregadoId`),
  KEY `agregadoId`
(`agregadoId`),
  CONSTRAINT `papasfritas_agregado_ibfk_1` FOREIGN KEY
(`papasfritaId`) REFERENCES `papasfritas`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `papasfritas_agregado_ibfk_2` FOREIGN KEY
(`agregadoId`) REFERENCES `agregado`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `papasfritas_agregado`
--

LOCK TABLES `papasfritas_agregado` WRITE;
/*!40000 ALTER TABLE `papasfritas_agregado` DISABLE KEYS */;
INSERT INTO `
papasfritas_agregado`
VALUES
  (1, 7),
  (2, 7),
  (3, 7),
  (1, 8),
  (2, 8),
  (3, 8),
  (1, 9),
  (2, 9),
  (3, 9),
  (1, 10),
  (2, 10),
  (3, 10),
  (1, 11),
  (2, 11),
  (3, 11),
  (1, 12),
  (2, 12),
  (3, 12),
  (1, 13),
  (2, 13),
  (3, 13);
/*!40000 ALTER TABLE `papasfritas_agregado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedido`
--

DROP TABLE IF EXISTS `pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `pedido`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `nombreCliente` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `productos` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `bebidas` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedido`
--

LOCK TABLES `pedido` WRITE;
/*!40000 ALTER TABLE `pedido` DISABLE KEYS */;
INSERT INTO `
pedido`
VALUES
  (1, 'mariano', '1 hamburgues grande.  coccion: jugosa.  con pan: pan arabe.  aderezos:ketchup,mostaza.  agregados:palta,grugere. // 2 papas grandes.  agregados:queso chedar.  // ', '2 coca zero.  tamanio:1 litro // ');
/*!40000 ALTER TABLE `pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `postre`
--

DROP TABLE IF EXISTS `postre`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `postre`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `postre`
--

LOCK TABLES `postre` WRITE;
/*!40000 ALTER TABLE `postre` DISABLE KEYS */;
/*!40000 ALTER TABLE `postre` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `producto`
--

DROP TABLE IF EXISTS `producto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `producto`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  `esNuevo` tinyint
(1) DEFAULT NULL,
  `grupoproductoId` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`),
  KEY `grupoproductoId`
(`grupoproductoId`),
  CONSTRAINT `producto_ibfk_1` FOREIGN KEY
(`grupoproductoId`) REFERENCES `grupoproducto`
(`id`) ON
DELETE
SET NULL
ON
UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET
=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto`
--

LOCK TABLES `producto` WRITE;
/*!40000 ALTER TABLE `producto` DISABLE KEYS */;
INSERT INTO `
producto`
VALUES
  (1, 'SUPER PANCHO', 1, 0, 50, 0, 1),
  (2, 'SUPER PANCHO DOBLE', 1, 1, 60.5, 0, 1),
  (3, 'SUPER PANCHO CON LLUVIA DE PAPAS', 1, 2, 100, 1, 1),
  (4, 'SUPER PANCHO CON HUEVO', 1, 0, 60, 0, 1),
  (5, 'SUPER PANCHO CON QUESO', 1, 1, 70, 1, 1),
  (6, 'SUPER PANCHO CON JAMÓN Y QUESO', 1, 2, 150, 1, 1),
  (7, 'HAMBURGUESA SIMPLE CHICA', 1, 0, 60, 0, 2),
  (8, 'HAMBURGUESA COMPLETA CHICA', 1, 1, 100, 1, 2),
  (9, 'HAMBURGESA DOBLE COMPLETA CHICA', 1, 0, 60, 0, 2),
  (10, 'HAMBURGUESA COMPLETA GRANDE', 1, 1, 100, 0, 2),
  (11, 'HAMBURGUESA DOBLE COMPLETA GRANDE', 1, 0, 60, 0, 2),
  (12, 'HAMBURGUESA COMPLETA CASERO CHICA', 1, 1, 100, 0, 2),
  (13, 'HAMBURGUESA COMPLETA CASERO GRANDE', 1, 0, 60, 0, 2),
  (14, 'HAMBURGUESA COMPLETA CASERO GRANDE PERFIL', 1, 1, 70, 1, 2),
  (16, 'HELADO', 1, 2, 200, 0, 4),
  (17, 'FLAN', 1, 2, 300, 0, 4),
  (18, 'PANQUEQUE', 1, 2, 500, 0, 4),
  (19, 'MARQUEE', 1, 2, 700, 0, 4);
/*!40000 ALTER TABLE `producto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `producto_aderezo`
--

DROP TABLE IF EXISTS `producto_aderezo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `producto_aderezo`
(
  `productoId` int
(11) NOT NULL,
  `aderezoId` int
(11) NOT NULL,
  PRIMARY KEY
(`productoId`,`aderezoId`),
  KEY `aderezoId`
(`aderezoId`),
  CONSTRAINT `producto_aderezo_ibfk_1` FOREIGN KEY
(`productoId`) REFERENCES `producto`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `producto_aderezo_ibfk_2` FOREIGN KEY
(`aderezoId`) REFERENCES `aderezo`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto_aderezo`
--

LOCK TABLES `producto_aderezo` WRITE;
/*!40000 ALTER TABLE `producto_aderezo` DISABLE KEYS */;
INSERT INTO `
producto_aderezo`
VALUES
  (1, 1),
  (2, 1),
  (3, 1),
  (4, 1),
  (5, 1),
  (6, 1),
  (7, 1),
  (8, 1),
  (9, 1),
  (10, 1),
  (11, 1),
  (12, 1),
  (13, 1),
  (14, 1),
  (1, 2),
  (2, 2),
  (3, 2),
  (4, 2),
  (5, 2),
  (6, 2),
  (7, 2),
  (8, 2),
  (9, 2),
  (10, 2),
  (11, 2),
  (12, 2),
  (13, 2),
  (14, 2),
  (1, 3),
  (2, 3),
  (3, 3),
  (4, 3),
  (5, 3),
  (6, 3),
  (7, 3),
  (8, 3),
  (9, 3),
  (10, 3),
  (11, 3),
  (12, 3),
  (13, 3),
  (14, 3),
  (1, 4),
  (2, 4),
  (3, 4),
  (4, 4),
  (5, 4),
  (6, 4),
  (7, 4),
  (8, 4),
  (9, 4),
  (10, 4),
  (11, 4),
  (12, 4),
  (13, 4),
  (14, 4);
/*!40000 ALTER TABLE `producto_aderezo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `producto_agregado`
--

DROP TABLE IF EXISTS `producto_agregado`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `producto_agregado`
(
  `productoId` int
(11) NOT NULL,
  `agregadoId` int
(11) NOT NULL,
  PRIMARY KEY
(`productoId`,`agregadoId`),
  KEY `agregadoId`
(`agregadoId`),
  CONSTRAINT `producto_agregado_ibfk_1` FOREIGN KEY
(`productoId`) REFERENCES `producto`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `producto_agregado_ibfk_2` FOREIGN KEY
(`agregadoId`) REFERENCES `agregado`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto_agregado`
--

LOCK TABLES `producto_agregado` WRITE;
/*!40000 ALTER TABLE `producto_agregado` DISABLE KEYS */;
INSERT INTO `
producto_agregado`
VALUES
  (1, 1),
  (2, 1),
  (3, 1),
  (4, 1),
  (5, 1),
  (6, 1),
  (7, 1),
  (8, 1),
  (9, 1),
  (10, 1),
  (11, 1),
  (12, 1),
  (13, 1),
  (14, 1),
  (1, 2),
  (2, 2),
  (3, 2),
  (4, 2),
  (5, 2),
  (6, 2),
  (7, 2),
  (8, 2),
  (9, 2),
  (10, 2),
  (11, 2),
  (12, 2),
  (13, 2),
  (14, 2),
  (1, 3),
  (2, 3),
  (3, 3),
  (4, 3),
  (5, 3),
  (6, 3),
  (7, 3),
  (8, 3),
  (9, 3),
  (10, 3),
  (11, 3),
  (12, 3),
  (13, 3),
  (14, 3),
  (1, 4),
  (2, 4),
  (3, 4),
  (4, 4),
  (5, 4),
  (6, 4),
  (7, 4),
  (8, 4),
  (9, 4),
  (10, 4),
  (11, 4),
  (12, 4),
  (13, 4),
  (14, 4),
  (1, 5),
  (2, 5),
  (3, 5),
  (4, 5),
  (5, 5),
  (6, 5),
  (7, 5),
  (8, 5),
  (9, 5),
  (10, 5),
  (11, 5),
  (12, 5),
  (13, 5),
  (14, 5),
  (1, 6),
  (2, 6),
  (3, 6),
  (4, 6),
  (5, 6),
  (6, 6),
  (7, 6),
  (8, 6),
  (9, 6),
  (10, 6),
  (11, 6),
  (12, 6),
  (13, 6),
  (14, 6);
/*!40000 ALTER TABLE `producto_agregado` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `producto_tipococcion`
--

DROP TABLE IF EXISTS `producto_tipococcion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `producto_tipococcion`
(
  `productoId` int
(11) NOT NULL,
  `tipoCoccionId` int
(11) NOT NULL,
  PRIMARY KEY
(`productoId`,`tipoCoccionId`),
  KEY `tipoCoccionId`
(`tipoCoccionId`),
  CONSTRAINT `producto_tipococcion_ibfk_1` FOREIGN KEY
(`productoId`) REFERENCES `producto`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `producto_tipococcion_ibfk_2` FOREIGN KEY
(`tipoCoccionId`) REFERENCES `tipococcion`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto_tipococcion`
--

LOCK TABLES `producto_tipococcion` WRITE;
/*!40000 ALTER TABLE `producto_tipococcion` DISABLE KEYS */;
INSERT INTO `
producto_tipococcion`
VALUES
  (10, 1),
  (11, 1),
  (12, 1),
  (13, 1),
  (10, 2),
  (11, 2),
  (12, 2),
  (13, 2),
  (10, 3),
  (11, 3),
  (12, 3),
  (13, 3);
/*!40000 ALTER TABLE `producto_tipococcion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `producto_tipopan`
--

DROP TABLE IF EXISTS `producto_tipopan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `producto_tipopan`
(
  `productoId` int
(11) NOT NULL,
  `tipoPanId` int
(11) NOT NULL,
  PRIMARY KEY
(`productoId`,`tipoPanId`),
  KEY `tipoPanId`
(`tipoPanId`),
  CONSTRAINT `producto_tipopan_ibfk_1` FOREIGN KEY
(`productoId`) REFERENCES `producto`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE,
  CONSTRAINT `producto_tipopan_ibfk_2` FOREIGN KEY
(`tipoPanId`) REFERENCES `tipopan`
(`id`) ON
DELETE CASCADE ON
UPDATE CASCADE
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto_tipopan`
--

LOCK TABLES `producto_tipopan` WRITE;
/*!40000 ALTER TABLE `producto_tipopan` DISABLE KEYS */;
INSERT INTO `
producto_tipopan`
VALUES
  (10, 1),
  (11, 1),
  (12, 1),
  (13, 1),
  (10, 2),
  (11, 2),
  (12, 2),
  (13, 2),
  (10, 4),
  (11, 4),
  (12, 4),
  (13, 4);
/*!40000 ALTER TABLE `producto_tipopan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `promocion`
--

DROP TABLE IF EXISTS `promocion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `promocion`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `activo` tinyint
(1) DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `grupoproductoId` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`),
  KEY `grupoproductoId`
(`grupoproductoId`),
  CONSTRAINT `promocion_ibfk_1` FOREIGN KEY
(`grupoproductoId`) REFERENCES `grupoproducto`
(`id`) ON
DELETE
SET NULL
ON
UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET
=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `promocion`
--

LOCK TABLES `promocion` WRITE;
/*!40000 ALTER TABLE `promocion` DISABLE KEYS */;
INSERT INTO `
promocion`
VALUES
  (1, 'promo1', 1, 0, 1),
  (2, 'promo2', 1, 1, 2),
  (3, 'promo3', 1, 2, 3);
/*!40000 ALTER TABLE `promocion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tamanio`
--

DROP TABLE IF EXISTS `tamanio`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `tamanio`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tamanio`
--

LOCK TABLES `tamanio` WRITE;
/*!40000 ALTER TABLE `tamanio` DISABLE KEYS */;
INSERT INTO `
tamanio`
VALUES
  (1, 'Vaso 220cc', 0),
  (2, 'Vaso 380cc', 1),
  (3, 'Vaso 600cc', 2),
  (4, 'Lata 330cc', 3),
  (5, 'Lata 500cc', 4),
  (6, 'Botella 600cc', 5),
  (7, 'Botella 750cc', 6),
  (8, 'Botella 1,25L', 7),
  (9, 'Botella 2,25L', 8);
/*!40000 ALTER TABLE `tamanio` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tipococcion`
--

DROP TABLE IF EXISTS `tipococcion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `tipococcion`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipococcion`
--

LOCK TABLES `tipococcion` WRITE;
/*!40000 ALTER TABLE `tipococcion` DISABLE KEYS */;
INSERT INTO `
tipococcion`
VALUES
  (1, 'ROJA', 0),
  (2, 'A PUNTO', 1),
  (3, 'BIEN COCIDA', 1);
/*!40000 ALTER TABLE `tipococcion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tipopan`
--

DROP TABLE IF EXISTS `tipopan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
SET character_set_client
= utf8mb4 ;
CREATE TABLE `tipopan`
(
  `id` int
(11) NOT NULL AUTO_INCREMENT,
  `descripcion` varchar
(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `orden` int
(11) DEFAULT NULL,
  `precio` float DEFAULT NULL,
  PRIMARY KEY
(`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipopan`
--

LOCK TABLES `tipopan` WRITE;
/*!40000 ALTER TABLE `tipopan` DISABLE KEYS */;
INSERT INTO `
tipopan`
VALUES
  (1, 'CASERO', 0, 20),
  (2, 'HAMBURGUESA', 1, 30),
  (3, 'BAGUETTE', 2, 40),
  (4, 'CRIOLLO', 3, 50);
/*!40000 ALTER TABLE `tipopan` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2019-11-07 14:08:00
