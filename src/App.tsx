import React, { useState } from 'react';

export default function App() {
  const [view, setView] = useState('home');
  const [showMoreTiendas, setShowMoreTiendas] = useState(false);
  const [showMoreRestaurantes, setShowMoreRestaurantes] = useState(false);

  // --- DATOS GLOBALES (ESTADO PRINCIPAL) ---
  const [data, setData] = useState({
    tiendas: [
      {
        id: 1,
        name: 'Artesanías El Jaguar',
        address: 'Andador Turístico 102',
        img: 'https://images.unsplash.com/photo-1531050171602-708bf3943d02?w=400',
        descripcion: '',
        whatsapp: '',
        telefono: '',
        web: '',
        email: '',
      },
      {
        id: 2,
        name: 'Textiles del Valle',
        address: 'García Vigil 200',
        img: 'https://images.unsplash.com/photo-1605722243979-fe0be8158232?w=400',
        descripcion: '',
        whatsapp: '',
        telefono: '',
        web: '',
        email: '',
      },
      {
        id: 3,
        name: 'Barro Negro Real',
        address: 'Abasolo 305',
        img: 'https://images.unsplash.com/photo-1590076215667-873d40375f4d?w=400',
        descripcion: '',
        whatsapp: '',
        telefono: '',
        web: '',
        email: '',
      },
    ],
    restaurantes: [
      {
        id: 8,
        name: 'Sabor a Mole',
        address: 'Centro Histórico',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
        descripcion: '',
        whatsapp: '',
        telefono: '',
        web: '',
        email: '',
      },
    ],
    hoteles: [
      {
        id: 15,
        name: 'Hotel Boutique Luna',
        address: 'Murguía 201',
        img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400',
        descripcion: '',
        whatsapp: '',
        telefono: '',
        web: '',
        email: '',
      },
    ],
  });

  // --- ESTADOS DE EDICIÓN ---
  const [selectedBiz, setSelectedBiz] = useState(null); // Negocio actual
  const [currentCat, setCurrentCat] = useState(''); // Categoría actual

  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [tempBizInfo, setTempBizInfo] = useState({}); // Borrador para el popup de info

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [productList, setProductList] = useState([]); // Catálogo local del negocio
  const [newProduct, setNewProduct] = useState({
    img: '',
    nombre: '',
    desc: '',
    precio: '',
  });

  const [zoomProduct, setZoomProduct] = useState(null);
  const [isEditingZoom, setIsEditingZoom] = useState(false);

  // --- FUNCIONES ---

  const handleOpenBiz = (cat, biz) => {
    setCurrentCat(cat);
    setSelectedBiz(biz);
    setTempBizInfo({ ...biz }); // Cargamos los datos actuales al borrador
    setProductList([]); // En un demo real, esto cargaría de una base de datos
    setView('detail');
  };

  const saveMainInfo = () => {
    // Actualizamos el estado global 'data' para que se vea en el Home
    const updatedCat = data[currentCat].map((b) =>
      b.id === tempBizInfo.id ? tempBizInfo : b
    );
    setData({ ...data, [currentCat]: updatedCat });

    // Actualizamos el negocio seleccionado para que se vea en el Banner
    setSelectedBiz(tempBizInfo);
    setIsInfoModalOpen(false);
  };

  const handleImageUpload = (e, setter, isMainPhoto = false) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (isMainPhoto) {
        setTempBizInfo((prev) => ({ ...prev, img: url }));
      } else {
        setter((prev) => ({ ...prev, img: url }));
      }
    }
  };

  const addProduct = () => {
    if (productList.length < 10) {
      setProductList([...productList, { ...newProduct, id: Date.now() }]);
      setNewProduct({ img: '', nombre: '', desc: '', precio: '' });
      setIsProductModalOpen(false);
    }
  };

  if (view === 'detail' && selectedBiz) {
    return (
      <div
        style={{
          backgroundColor: '#0f172a',
          color: 'white',
          minHeight: '100vh',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Banner Dinámico */}
        <div
          style={{
            height: '280px',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#1e293b',
          }}
        >
          <img
            src={selectedBiz.img}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.4,
            }}
            alt="banner"
          />
          <div style={bannerOverlay}>
            <button onClick={() => setView('home')} style={backBtn}>
              {' '}
              ← VOLVER AL INICIO{' '}
            </button>
            <h1
              style={{
                fontSize: '3.5rem',
                margin: 0,
                textTransform: 'uppercase',
              }}
            >
              {selectedBiz.name}
            </h1>
          </div>
        </div>

        <div style={mainGrid}>
          {/* Sidebar Info */}
          <div style={sidebarStyle}>
            <h2 style={{ margin: '0 0 15px 0', color: '#facc15' }}>
              {selectedBiz.name}
            </h2>
            <div
              style={{
                marginBottom: '25px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {selectedBiz.descripcion && (
                <p style={descText}>{selectedBiz.descripcion}</p>
              )}
              {selectedBiz.direccion && (
                <div style={infoItem}>📍 {selectedBiz.direccion}</div>
              )}
              {selectedBiz.whatsapp && (
                <div style={infoItem}>💬 {selectedBiz.whatsapp}</div>
              )}
              {selectedBiz.telefono && (
                <div style={infoItem}>📞 {selectedBiz.telefono}</div>
              )}
              {selectedBiz.web && (
                <div style={infoItem}>🌐 {selectedBiz.web}</div>
              )}
              {selectedBiz.email && (
                <div style={infoItem}>✉️ {selectedBiz.email}</div>
              )}
            </div>
            <button onClick={() => setIsInfoModalOpen(true)} style={editBtn}>
              📝 EDITAR LA INFORMACIÓN
            </button>
          </div>

          {/* Catálogo */}
          <div>
            <div style={catalogHeader}>
              <h3 style={{ margin: 0 }}>CATÁLOGO DE PRODUCTOS</h3>
              <button
                onClick={() => setIsProductModalOpen(true)}
                style={addProdBtn}
              >
                ➕ AGREGAR PRODUCTO ({productList.length}/10)
              </button>
            </div>

            <div style={productGrid}>
              {productList.map((prod) => (
                <div
                  key={prod.id}
                  style={productCard}
                  onClick={() => {
                    setZoomProduct(prod);
                    setIsEditingZoom(false);
                  }}
                >
                  <div style={productImgContainer}>
                    {prod.img ? (
                      <img src={prod.img} style={imgFit} alt="p" />
                    ) : (
                      'SIN FOTO'
                    )}
                  </div>
                  <div style={{ padding: '15px' }}>
                    <h4 style={{ margin: '0 0 5px 0' }}>{prod.nombre}</h4>
                    <div style={cardPrice}>${prod.precio}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* POPUP: EDITAR INFORMACIÓN Y FOTO PRINCIPAL */}
        {isInfoModalOpen && (
          <div style={modalOverlay}>
            <div style={modalContent}>
              <h2 style={{ color: '#facc15', marginTop: 0 }}>
                Editar Perfil del Negocio
              </h2>
              <div style={formStack}>
                {/* Editor de Foto Principal */}
                <div style={uploadBoxMain}>
                  <label
                    style={{
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: 'bold',
                    }}
                  >
                    🖼️ AGREGAR / EDITAR FOTO PRINCIPAL
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleImageUpload(e, null, true)}
                      accept="image/*"
                    />
                  </label>
                  <div
                    style={{
                      marginTop: '10px',
                      height: '80px',
                      backgroundColor: '#0f172a',
                      borderRadius: '8px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={tempBizInfo.img}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      alt="thumb"
                    />
                  </div>
                </div>

                <textarea
                  style={{ ...inputS, height: '60px' }}
                  placeholder="Descripción de la tienda"
                  value={tempBizInfo.descripcion}
                  onChange={(e) =>
                    setTempBizInfo({
                      ...tempBizInfo,
                      descripcion: e.target.value,
                    })
                  }
                />
                <input
                  style={inputS}
                  placeholder="Dirección"
                  value={tempBizInfo.direccion}
                  onChange={(e) =>
                    setTempBizInfo({
                      ...tempBizInfo,
                      direccion: e.target.value,
                    })
                  }
                />
                <input
                  style={inputS}
                  placeholder="WhatsApp"
                  value={tempBizInfo.whatsapp}
                  onChange={(e) =>
                    setTempBizInfo({ ...tempBizInfo, whatsapp: e.target.value })
                  }
                />
                <input
                  style={inputS}
                  placeholder="Teléfono"
                  value={tempBizInfo.telefono}
                  onChange={(e) =>
                    setTempBizInfo({ ...tempBizInfo, telefono: e.target.value })
                  }
                />
                <input
                  style={inputS}
                  placeholder="Página Web"
                  value={tempBizInfo.web}
                  onChange={(e) =>
                    setTempBizInfo({ ...tempBizInfo, web: e.target.value })
                  }
                />
                <input
                  style={inputS}
                  placeholder="Email"
                  value={tempBizInfo.email}
                  onChange={(e) =>
                    setTempBizInfo({ ...tempBizInfo, email: e.target.value })
                  }
                />
              </div>
              <div style={modalActions}>
                <button
                  onClick={() => setIsInfoModalOpen(false)}
                  style={cancelB}
                >
                  CANCELAR
                </button>
                <button onClick={saveMainInfo} style={saveB}>
                  GUARDAR CAMBIOS
                </button>
              </div>
            </div>
          </div>
        )}

        {/* OTROS MODALES (AGREGAR PRODUCTO Y ZOOM) SE MANTIENEN IGUAL... */}
        {isProductModalOpen && (
          <div style={modalOverlay}>
            <div style={modalContent}>
              <h2 style={{ color: '#facc15', marginTop: 0 }}>Nuevo Producto</h2>
              <div style={formStack}>
                <div style={uploadBox}>
                  <label style={{ cursor: 'pointer' }}>
                    📷 ADJUNTAR FOTO{' '}
                    <input
                      type="file"
                      style={{ display: 'none' }}
                      onChange={(e) => handleImageUpload(e, setNewProduct)}
                    />
                  </label>
                  {newProduct.img && (
                    <img src={newProduct.img} style={thumbS} alt="p" />
                  )}
                </div>
                <input
                  style={inputS}
                  placeholder="Nombre"
                  value={newProduct.nombre}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, nombre: e.target.value })
                  }
                />
                <textarea
                  style={{ ...inputS, height: '50px' }}
                  placeholder="Descripción"
                  value={newProduct.desc}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, desc: e.target.value })
                  }
                />
                <input
                  style={inputS}
                  placeholder="Precio"
                  value={newProduct.precio}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, precio: e.target.value })
                  }
                />
              </div>
              <div style={modalActions}>
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  style={cancelB}
                >
                  CERRAR
                </button>
                <button onClick={addProduct} style={saveB}>
                  AGREGAR
                </button>
              </div>
            </div>
          </div>
        )}

        {zoomProduct && (
          <div style={modalOverlay} onClick={() => setZoomProduct(null)}>
            <div style={zoomContainer} onClick={(e) => e.stopPropagation()}>
              <button style={closeZoomBtn} onClick={() => setZoomProduct(null)}>
                ✕
              </button>
              <div style={zoomContent}>
                <div style={zoomImgBox}>
                  <img src={zoomProduct.img} style={imgFit} alt="z" />
                </div>
                <div style={zoomInfoBox}>
                  <h2 style={{ color: '#facc15', margin: '0 0 15px 0' }}>
                    {zoomProduct.nombre}
                  </h2>
                  <p style={{ color: '#cbd5e1', lineHeight: '1.5' }}>
                    {zoomProduct.desc}
                  </p>
                  <div
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 'bold',
                      marginTop: '20px',
                    }}
                  >
                    ${zoomProduct.precio}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- HOME ---
  return (
    <div
      style={{
        backgroundColor: '#0f172a',
        color: 'white',
        minHeight: '100vh',
        padding: '50px',
        fontFamily: 'sans-serif',
      }}
    >
      <header style={headerStyle}>
        <h1 style={{ margin: 0, fontSize: '3rem', fontWeight: '900' }}>
          OAXACA EXPLORE DEMO
        </h1>
        <p style={{ fontWeight: 'bold', opacity: 0.8, marginTop: '10px' }}>
          PANEL DE GESTIÓN MULTI-NEGOCIO
        </p>
      </header>

      {['tiendas', 'restaurantes', 'hoteles'].map((cat) => (
        <section
          key={cat}
          style={{ maxWidth: '1200px', margin: '0 auto 60px auto' }}
        >
          <h2
            style={{
              borderLeft: '6px solid #facc15',
              paddingLeft: '20px',
              textTransform: 'uppercase',
              marginBottom: '30px',
            }}
          >
            {cat}
          </h2>
          <div style={homeGrid}>
            {data[cat].map((biz) => (
              <div
                key={biz.id}
                onClick={() => handleOpenBiz(cat, biz)}
                style={bizCard}
              >
                <img
                  src={biz.img}
                  style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                  alt="b"
                />
                <div style={{ padding: '25px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.4rem' }}>{biz.name}</h3>
                  <p
                    style={{
                      color: '#94a3b8',
                      fontSize: '0.9rem',
                      marginTop: '8px',
                    }}
                  >
                    📍 {biz.address || 'Oaxaca, México'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

// --- ESTILOS ---
const bannerOverlay = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '0 60px',
};
const mainGrid = {
  display: 'grid',
  gridTemplateColumns: '400px 1fr',
  gap: '50px',
  padding: '50px',
  maxWidth: '1600px',
  margin: '0 auto',
};
const sidebarStyle = {
  backgroundColor: '#1e293b',
  padding: '35px',
  borderRadius: '30px',
  border: '1px solid #334155',
  height: 'fit-content',
};
const descText = { fontStyle: 'italic', color: '#cbd5e1', fontSize: '15px' };
const infoItem = {
  fontSize: '14px',
  color: '#cbd5e1',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
};
const catalogHeader = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '30px',
  borderBottom: '2px solid #334155',
  paddingBottom: '20px',
};
const productGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '30px',
};
const productCard = {
  backgroundColor: '#1e293b',
  borderRadius: '25px',
  border: '1px solid #334155',
  overflow: 'hidden',
  cursor: 'pointer',
};
const productImgContainer = {
  height: '200px',
  backgroundColor: '#0f172a',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
const imgFit = { width: '100%', height: '100%', objectFit: 'cover' };
const cardPrice = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#facc15',
  marginTop: '10px',
};
const modalOverlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0,0,0,0.92)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};
const modalContent = {
  backgroundColor: '#1e293b',
  width: '480px',
  padding: '40px',
  borderRadius: '30px',
  border: '1px solid #334155',
  maxHeight: '90vh',
  overflowY: 'auto',
};
const formStack = { display: 'flex', flexDirection: 'column', gap: '15px' };
const inputS = {
  padding: '12px',
  borderRadius: '10px',
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  color: 'white',
  outline: 'none',
};
const modalActions = { display: 'flex', gap: '15px', marginTop: '30px' };
const cancelB = {
  flex: 1,
  padding: '14px',
  backgroundColor: '#334155',
  color: 'white',
  borderRadius: '12px',
  cursor: 'pointer',
  border: 'none',
  fontWeight: 'bold',
};
const saveB = {
  flex: 1.5,
  padding: '14px',
  backgroundColor: '#facc15',
  border: 'none',
  color: 'black',
  borderRadius: '12px',
  cursor: 'pointer',
  fontWeight: 'bold',
};
const backBtn = {
  width: 'fit-content',
  padding: '12px 25px',
  borderRadius: '30px',
  backgroundColor: '#facc15',
  border: 'none',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginBottom: '25px',
  color: 'black',
};
const editBtn = {
  width: '100%',
  padding: '18px',
  backgroundColor: '#facc15',
  border: 'none',
  borderRadius: '15px',
  fontWeight: 'bold',
  cursor: 'pointer',
  color: 'black',
  fontSize: '14px',
};
const addProdBtn = {
  padding: '12px 25px',
  backgroundColor: '#334155',
  borderRadius: '30px',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  border: 'none',
};
const uploadBox = {
  textAlign: 'center',
  padding: '15px',
  border: '1px dashed #475569',
  borderRadius: '12px',
};
const uploadBoxMain = {
  textAlign: 'center',
  padding: '15px',
  backgroundColor: '#2d3748',
  borderRadius: '15px',
  border: '1px solid #4a5568',
};
const thumbS = {
  width: '50px',
  height: '50px',
  marginLeft: '15px',
  borderRadius: '8px',
};
const zoomContainer = {
  backgroundColor: '#1e293b',
  width: '90%',
  maxWidth: '1000px',
  borderRadius: '40px',
  overflow: 'hidden',
  position: 'relative',
};
const closeZoomBtn = {
  position: 'absolute',
  top: '25px',
  right: '25px',
  backgroundColor: 'rgba(0,0,0,0.6)',
  color: 'white',
  border: 'none',
  width: '45px',
  height: '45px',
  borderRadius: '50%',
  cursor: 'pointer',
  zIndex: 20,
};
const zoomContent = { display: 'grid', gridTemplateColumns: '1.2fr 1fr' };
const zoomImgBox = { height: '600px', backgroundColor: '#0f172a' };
const zoomInfoBox = {
  padding: '60px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};
const headerStyle = {
  backgroundColor: '#facc15',
  padding: '50px',
  borderRadius: '40px',
  textAlign: 'center',
  marginBottom: '60px',
  color: 'black',
  boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
};
const homeGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '40px',
};
const bizCard = {
  backgroundColor: '#1e293b',
  borderRadius: '30px',
  overflow: 'hidden',
  cursor: 'pointer',
  border: '1px solid #334155',
  transition: '0.3s transform',
};
