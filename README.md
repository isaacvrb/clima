# Clima

Aplicação web para consultar as condições climáticas atuais de qualquer cidade do mundo. Basta digitar o nome da cidade e visualizar temperatura, sensação térmica, umidade, precipitação e vento em tempo real.

Projeto desenvolvido durante o curso **Fullstack com IA** da [B7Web](https://b7web.com.br).

## Funcionalidades

- 🔍 Busca de clima por nome de cidade (geocodificação automática)
- 🌡️ Temperatura atual e sensação térmica
- 💧 Umidade relativa do ar
- 🌧️ Probabilidade de precipitação
- 💨 Velocidade e direção do vento (com conversão para ponto cardeal)
- ☀️🌙 Indicação de dia/noite com base no horário local da cidade
- 📝 Descrição textual da condição do tempo (em português)
- ⏳ Estados visuais de carregamento, resultado e tela inicial

## Tecnologias

- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (build e servidor de desenvolvimento)
- HTML e CSS (sem frameworks)
- [Open-Meteo API](https://open-meteo.com/) — dados de clima e geocodificação gratuitos, sem chave de API

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
# Instalar as dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível no endereço exibido no terminal (por padrão, `http://localhost:5173`).

## Scripts disponíveis

| Comando           | Descrição                                              |
| ----------------- | ------------------------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento com hot reload    |
| `npm run build`   | Verifica os tipos (`tsc`) e gera o build de produção   |
| `npm run preview` | Serve localmente o build de produção gerado em `dist/` |

## Estrutura do projeto

```
clima/
├── index.html                # Estrutura HTML da aplicação
├── public/                   # Arquivos estáticos (favicon, ícones)
└── src/
    ├── main.ts               # Ponto de entrada: eventos, estados e renderização
    ├── style.css             # Estilos da aplicação
    ├── assets/               # Ícones de sol e lua
    ├── services/
    │   └── openMeteo.ts      # Integração com a API Open-Meteo
    ├── types/
    │   └── weather.ts        # Tipagens dos dados de clima
    └── utils/
        ├── weatherCode.ts    # Conversão de código de clima em descrição
        └── windDirection.ts  # Conversão de graus em ponto cardeal
```

## Como funciona

1. O usuário digita o nome de uma cidade e clica em **Buscar** (ou pressiona Enter).
2. A cidade é convertida em coordenadas (latitude/longitude) através da API de geocodificação da Open-Meteo.
3. Com as coordenadas, os dados climáticos atuais são consultados na API de previsão da Open-Meteo.
4. Os dados são formatados e exibidos na interface.

Nenhuma chave de API é necessária, pois a Open-Meteo é gratuita para uso não comercial.
