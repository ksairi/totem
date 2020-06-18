const Sequelize = require('sequelize')

module.exports.createStore = async () => {
  const db = new Sequelize('totem', 'root', 'ksairi', {
    host: 'localhost',
    dialect: 'mysql',
    define: {
      freezeTableName: true,
      timestamps: false
    }
  })

  const grupoProducto = db.define('grupoproducto', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER
  })

  const producto = db.define('producto', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT,
    esNuevo: Sequelize.BOOLEAN
  })
  grupoProducto.hasMany(producto)

  const tipoCoccion = db.define('tipococcion', {
    descripcion: Sequelize.STRING,
    orden: Sequelize.INTEGER
  })

  producto.belongsToMany(tipoCoccion, {
    through: 'producto_tipococcion',
    as: 'tiposCocciones'
  })

  const tipoPan = db.define('tipopan', {
    descripcion: Sequelize.STRING,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT
  })

  producto.belongsToMany(tipoPan, {
    through: 'producto_tipopan',
    as: 'tiposPanes'
  })

  const aderezo = db.define('aderezo', {
    descripcion: Sequelize.STRING,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT
  })

  producto.belongsToMany(aderezo, { through: 'producto_aderezo' })

  const agregado = db.define('agregado', {
    descripcion: Sequelize.STRING,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT,
    paraTablet: Sequelize.BOOLEAN,
    paraTotem: Sequelize.BOOLEAN
  })

  producto.belongsToMany(agregado, { through: 'producto_agregado' })

  const papasFritas = db.define('papasfritas', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT
  })

  papasFritas.belongsToMany(agregado, { through: 'papasfritas_agregado' })

  const tipoBebida = db.define('bebida_tipo', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER
  })

  const bebida = db.define('bebida', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER,
    precio: Sequelize.FLOAT
  })

  tipoBebida.hasMany(bebida)

  const tamanio = db.define('tamanio', {
    descripcion: Sequelize.STRING,
    orden: Sequelize.INTEGER
  })

  bebida.belongsToMany(tamanio, { through: 'bebida_tamanio' })

  const promocion = db.define('promocion', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER
  })

  promocion.belongsTo(grupoProducto)

  const destacado = db.define('destacado', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER
  })

  destacado.belongsTo(grupoProducto, { as: 'grupoProducto' })

  const pedido = db.define('pedido', {
    nombreCliente: Sequelize.STRING,
    productos: Sequelize.STRING,
    bebidas: Sequelize.STRING
  })

  const formaDePago = db.define('forma_de_pago', {
    descripcion: Sequelize.STRING,
    activo: Sequelize.BOOLEAN,
    orden: Sequelize.INTEGER
  })

  const productoCoccion = db.define('producto_tipococcion', {
    productoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'producto',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    tipoCoccionId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'tipococcion',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    }
  })

  const productoTipopan = db.define('producto_tipopan', {
    productoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'producto',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    tipoPanId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'tipopan',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    }
  })

  const productoAderezo = db.define('producto_aderezo', {
    productoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'producto',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    aderezoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'aderezo',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    }
  })

  const productoAgregado = db.define('producto_agregado', {
    productoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'producto',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    agregadoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'agregado',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    }
  })

  const bebidaTamanio = db.define('bebida_tamanio', {
    bebidaId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'bebida',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    tamanioId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'tamanio',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    precio: Sequelize.FLOAT
  })

  const papasFritasAgregado = db.define('papasfritas_agregado', {
    papasfritaId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'papasfritas',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    },
    agregadoId: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      references: {
        model: 'agregado',
        key: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    }
  })

  // await grupoProducto.sync({ force: true })
  // await producto.sync({ force: true })
  // await tipoCoccion.sync({ force: true })
  // await tipoPan.sync({ force: true })
  // await aderezo.sync({ force: true })
  // await agregado.sync({ force: true })
  // await papasFritas.sync({ force: true })
  // await tipoBebida.sync({ force: true })
  // await bebida.sync({ force: true })
  // await tamanio.sync({ force: true })
  // await promocion.sync({ force: true })
  // await destacado.sync({ force: true })

  // await productoCoccion.sync({ force: true })
  // await productoTipopan.sync({ force: true })
  // await productoAgregado.sync({ force: true })
  // await productoAderezo.sync({ force: true })
  // await bebidaTamanio.sync({ force: true })
  // await papasFritasAgregado.sync({ force: true })
  // await pedido.sync({ force: true })
  // await formaDePago.sync({ force: true })

  return {
    grupoProducto,
    producto,
    tipoCoccion,
    tipoPan,
    aderezo,
    agregado,
    papasFritas,
    tipoBebida,
    bebida,
    tamanio,
    promocion,
    destacado,
    productoCoccion,
    productoTipopan,
    productoAgregado,
    productoAderezo,
    bebidaTamanio,
    papasFritasAgregado,
    pedido,
    formaDePago
  }
}
