# 🔑 Lead Sniper Pro - Configuración de APIs

## 📋 Descripción

Lead Sniper Pro puede funcionar en **3 modos diferentes**:

1. **🎮 Modo Demo** (Por defecto) - Datos simulados, sin costo
2. **🤖 Modo Local** - Búsqueda real con Tavily + Scoring local gratuito
3. **🧠 Modo OpenAI** - Búsqueda real con Tavily + Scoring preciso con IA

---

## 🚀 Guía de Configuración

### Paso 1: Obtener Tavily API Key (Gratis)

Tavily es el motor de búsqueda que rastrea plataformas como Reddit, Twitter, LinkedIn, etc.

1. Ir a **[tavily.com](https://tavily.com)**
2. Crear cuenta gratuita
3. Ir a **Dashboard → API Keys**
4. Copiar tu API key (empieza con `tvly-...`)
5. **Plan gratuito**: 1,000 búsquedas/mes

---

### Paso 2: Obtener OpenAI API Key (Opcional)

OpenAI se usa para el scoring inteligente de leads. Si no la configurás, usará scoring local gratuito.

1. Ir a **[platform.openai.com](https://platform.openai.com)**
2. Crear cuenta / Iniciar sesión
3. Ir a **API Keys** → **Create new secret key**
4. Copiar tu API key (empieza con `sk-proj-...` o `sk-...`)
5. **Costo estimado**: ~$0.001 por lead analizado (GPT-4o-mini)

---

### Paso 3: Configurar en Lead Sniper Pro

#### Opción A: Desde la interfaz web

1. Abrir Lead Sniper Pro
2. Ir a **⚙️ Configuración**
3. Click en **🔧 Configurar APIs**
4. Pegar tus API keys:
   - 🔍 **Tavily API Key**: `tvly-tu_key_aqui`
   - 🧠 **OpenAI API Key** (opcional): `sk-proj-tu_key_aqui`
5. Click en **💾 Guardar Configuración**

#### Opción B: Desde la consola del navegador

Abrir DevTools (F12) → Console y ejecutar:

```javascript
// Configurar Tavily (obligatorio para búsqueda real)
localStorage.setItem('tavily_api_key', 'tvly-tu_key_aqui');

// Configurar OpenAI (opcional, para scoring con IA)
localStorage.setItem('openai_api_key', 'sk-proj-tu_key_aqui');

// Recargar la página
location.reload();
```

---

## 🎯 Modos de Uso

### 1. Modo Demo (Por defecto)

```
✅ Sin configuración necesaria
✅ Datos realistas de prueba
❌ No busca leads reales
```

**Activar**: En el sidebar, activar **🧪 Modo Demo**

---

### 2. Modo Local (Gratis)

```
✅ Búsqueda real con Tavily
✅ Scoring local sin costo
✅ 1,000 búsquedas/mes gratis
⚠️ Scoring menos preciso que OpenAI
```

**Configuración necesaria**:
- ✅ Tavily API Key
- ❌ OpenAI API Key (no necesaria)

**Activar**: 
1. Desactivar **🧪 Modo Demo** en sidebar
2. Seleccionar **🤖 Local (gratis)** en "Motor de análisis"

---

### 3. Modo OpenAI (Preciso)

```
✅ Búsqueda real con Tavily
✅ Scoring preciso con IA (GPT-4o-mini)
💰 Costo: ~$0.001 por lead
✅ Análisis detallado de seriedad
```

**Configuración necesaria**:
- ✅ Tavily API Key
- ✅ OpenAI API Key

**Activar**:
1. Desactivar **🧪 Modo Demo** en sidebar
2. Seleccionar **🧠 OpenAI (preciso)** en "Motor de análisis"

---

## 💰 Costos Estimados

### Tavily (Búsqueda)

| Plan | Costo | Búsquedas/mes |
|------|-------|---------------|
| **Gratuito** | $0 | 1,000 |
| **Pro** | $0.005/búsqueda | Ilimitadas |

**Ejemplo**: 100 leads = ~5-10 búsquedas = **$0** (plan gratuito)

### OpenAI (Scoring)

| Modelo | Costo | Precisión |
|--------|-------|-----------|
| **Local** | $0 | ⭐⭐⭐ |
| **GPT-4o-mini** | ~$0.001/lead | ⭐⭐⭐⭐⭐ |

**Ejemplo**: 100 leads = ~$0.10

---

## 🔐 Seguridad

### ✅ Tus API keys están seguras:

- Se guardan **solo en tu navegador** (localStorage)
- **No se envían a ningún servidor externo**
- **No se comparten** con terceros
- Solo se usan para llamadas directas a Tavily y OpenAI

### 🗑️ Para eliminar tus keys:

```javascript
// Desde la consola del navegador (F12)
localStorage.removeItem('tavily_api_key');
localStorage.removeItem('openai_api_key');
location.reload();
```

O desde la interfaz: **⚙️ Configuración** → **🔧 Configurar APIs** → **🗑️ Limpiar**

---

## 🧪 Prueba sin Gastar Dinero

### Método 1: Modo Demo
- Activa **🧪 Modo Demo** en el sidebar
- Experimenta con datos realistas
- Sin costo, sin APIs

### Método 2: Solo Tavily (Gratis)
- Configura solo Tavily API key
- Usa **🤖 Local (gratis)** para scoring
- 1,000 búsquedas gratis/mes

---

## ❓ Troubleshooting

### Error: "Tavily API key not configured"

**Solución**: Configurar Tavily API key en ⚙️ Configuración

### Error: "OpenAI API error: 401 Unauthorized"

**Solución**: Verificar que la API key de OpenAI sea válida y tenga créditos

### No encuentra leads

**Posibles causas**:
- Keywords muy específicas → Probar keywords más generales
- Plataformas sin resultados → Cambiar plataformas
- Filtros muy restrictivos → Bajar budget mínimo o score mínimo

### Búsqueda muy lenta

**Solución**: 
- Reducir cantidad de keywords
- Reducir cantidad de plataformas
- Cambiar a modo Local (más rápido que OpenAI)

---

## 📊 Comparación de Modos

| Característica | Demo | Local | OpenAI |
|----------------|------|-------|--------|
| **Costo** | Gratis | Gratis* | ~$0.001/lead |
| **Búsqueda real** | ❌ | ✅ | ✅ |
| **Scoring preciso** | ❌ | ⚠️ | ✅ |
| **Velocidad** | Instantáneo | Rápido | 1-2 seg/lead |
| **APIs necesarias** | Ninguna | Tavily | Tavily + OpenAI |
| **Ideal para** | Pruebas | Uso regular | Clientes serios |

\* Tavily gratis hasta 1,000 búsquedas/mes

---

## 🎓 Flujo de Trabajo Recomendado

### Para Comenzar (Gratis)

1. ✅ Activar **Modo Demo** para aprender la interfaz
2. ✅ Experimentar con keywords y filtros
3. ✅ Ver cómo funciona el scoring

### Para Uso Regular (Gratis)

1. ✅ Obtener Tavily API key (gratis)
2. ✅ Desactivar Modo Demo
3. ✅ Usar **Scoring Local** (gratis)
4. ✅ 1,000 leads/mes sin costo

### Para Máxima Precisión ($)

1. ✅ Obtener OpenAI API key
2. ✅ Activar **Scoring OpenAI**
3. ✅ Analizar solo leads prometedores
4. ✅ ~$0.10 por 100 leads analizados

---

## 📞 Soporte

Para problemas o preguntas:

1. Verificar este README
2. Revisar la consola del navegador (F12) para errores
3. Verificar que las API keys sean válidas
4. Probar en modo Demo primero

---

## 🚀 ¡Listo para Comenzar!

1. Ir a **⚙️ Configuración**
2. Click en **🔧 Configurar APIs**
3. Pegar tus keys
4. Desactivar **🧪 Modo Demo**
5. Click en **🔍 Buscar Leads** → **🚀 LANZAR BÚSQUEDA IA**

---

**¡Buena caza de leads! 🎯**
