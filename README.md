# CH-3 - Curriculum Hacker 3

Aplicação web para otimização de currículos usando IA. Transforme seu currículo em uma máquina de conseguir entrevistas com o método CH-3.

## 🚀 Funcionalidades

- **Otimização Inteligente**: Análise profunda da vaga e adaptação agressiva do currículo
- **Análise ATS**: Identificação e inclusão de palavras-chave essenciais
- **Score de Compatibilidade**: Veja em tempo real como seu currículo se encaixa na vaga
- **Currículo Personalizado**: Receba um currículo CH-3 otimizado pronto para download em PDF
- **Garantia de Resposta**: Currículos otimizados recebem 3x mais respostas

## 🛠️ Tecnologias

- **Vite** - Build tool e dev server
- **TypeScript** - Tipagem estática
- **React** - Biblioteca UI
- **shadcn-ui** - Componentes UI
- **Tailwind CSS** - Estilização
- **GROQ AI** - Otimização de currículos com IA
- **PDF.js** - Extração de texto de PDFs
- **jsPDF** - Geração de PDFs

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd vaga-perfect
```

2. Instale as dependências:
```bash
npm install
```

3. Configure a chave API do GROQ:
   - Obtenha sua chave em: https://console.groq.com/
   - Crie um arquivo `.env` na raiz do projeto
   - Adicione:
   ```
   VITE_GROQ_API_KEY=sua_chave_api_groq_aqui
   ```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

## 🚀 Deploy

Para fazer build de produção:

```bash
npm run build
```

Os arquivos estarão na pasta `dist/` prontos para deploy.

## 📝 Licença

Este projeto é privado.
