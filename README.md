# A Vida Lá Fora 🌸🦋

> **Um jogo indie de exploração, simulação de vida e investigação de mistério.**  
> Inspirado na estética aconchegante de clássicos de simulação social (*The Sims 2*) e na interface investigativa de romances visuais e mistérios (*Criminal Case* / *Persona*).

---

## 👥 Autoras & Créditos
- **Camila Silva**
- **Karina Rodrigues**
- **Yasmin Silva**

---

## 🎮 Sobre o Jogo

Em **"A Vida Lá Fora"**, você acompanha **Laila**, uma estudante da **AFESU Veleiros**, equilibrando sua rotina diária de estudos, passeios pela cidade e a apuração de um antigo enigma: o **"Projeto Asas"**, ocorrido há 5 anos.

### 🌟 Personagens Canônicos
1. **Sabine**: Colega dedicada, observadora e reflexiva. Veste gola alta azul-escura, calça cargo preta e óculos modernos.
2. **Amelie**: Amiga calorosa e comunicativa. Veste cardigã estampado com laranjas sobre blusa amarela, jeans reto e tênis claros.
3. **Laila (Protagonista)**: Jovem investigadora de cabelos longos castanhos ondulados, óculos redondos dourados, crucifixo permanente, camiseta branca e jardineira jeans azul clássica.

---

## 📁 Estrutura do Repositório

```text
├── index.html          # Arquivo principal do jogo (Three.js r128, áudio, UI, shaders)
├── vercel.json         # Configuração de roteamento estático e headers de segurança para Vercel
├── .gitignore          # Arquivos ignorados (backups, logs, temporários)
├── README.md           # Documentação completa do projeto
├── assets/             # Texturas, ícones e recursos multimídia
└── logo/               # Identidade visual e logotipos
```

---

## 🚀 Como Rodar o Jogo em Casa (Localmente)

O jogo foi desenvolvido para ser extremamente leve e rodar diretamente no navegador, sem exigir placas de vídeo pesadas ou compilações complexas.

### Opção 1: Abrir diretamente no Navegador (Mais Rápido)
1. Dê um duplo clique no arquivo `index.html` ou clique com o botão direito e selecione **"Abrir com" -> Google Chrome / Edge / Firefox**.

### Opção 2: Servidor Local via Visual Studio Code (Live Server) - Recomendado
1. Abra a pasta do projeto no **VS Code**.
2. Instale a extensão **Live Server** (caso ainda não tenha).
3. Clique com o botão direito em `index.html` e escolha **"Open with Live Server"**.
4. O jogo abrirá automaticamente em `http://127.0.0.1:5500`.

### Opção 3: Servidor Local via Python ou Node.js
Se tiver Python instalado:
```bash
python -m http.server 8000
```
Depois acesse: `http://localhost:8000`

---

## 🌐 Como Fazer Deploy na Vercel

O projeto já conta com o arquivo `vercel.json` configurado para hospedar o jogo como site estático instantaneamente.

### Passo a Passo:
1. Acesse [vercel.com](https://vercel.com) e faça login com sua conta do **GitHub**.
2. Clique no botão **"Add New..."** e selecione **"Project"**.
3. Localize e importe o repositório **`Camiisilva/avidalafora`**.
4. Na tela de configuração:
   - **Framework Preset**: Deixe como `Other` (HTML Estático).
   - **Root Directory**: `./` (padrão).
5. Clique em **"Deploy"**.
6. Em menos de 1 minuto, seu jogo estará online com um link público (ex: `https://avidalafora.vercel.app`)!

---

## 🔄 Fluxo de Atualização (Git & GitHub)

Para enviar novas alterações feitas em casa para o GitHub e atualizar a Vercel automaticamente:

```bash
# 1. Verificar arquivos modificados
git status

# 2. Adicionar as alterações
git add .

# 3. Criar o commit
git commit -m "feat: melhorias no jogo"

# 4. Enviar para o repositório no GitHub
git push -u origin main
```
Assim que você der o `git push`, a Vercel atualizará o jogo na web automaticamente em instantes!

---

## ⌨️ Controles do Jogo

| Tecla / Ação | Função |
| :--- | :--- |
| **W, A, S, D** / **Setas** | Movimentar a protagonista (Laila) |
| **Shift** | Correr |
| **Espaço** | Pular |
| **E** | Interagir com objetos, móveis e NPCs |
| **Botão Direito + Mover Mouse** | Rotacionar câmera 3D |
| **Roda do Mouse (Scroll)** | Zoom in / Zoom out da câmera |
| **I** | Abrir/Fechar Caderno de Pistas e Conexões |
| **P** | Abrir/Fechar Celular |
| **M** | Abrir Mapa da Cidade |

---

*Desenvolvido com carinho para o projeto AFESU Veleiros.* 🦋✨
