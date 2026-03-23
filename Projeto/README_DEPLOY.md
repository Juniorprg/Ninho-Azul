# Guia de Implantação (Deployment) - Ninho Azul

Para colocar o site **Ninho Azul** no ar, siga estas instruções simples utilizando a plataforma **Render**.

## 1. Subir para o GitHub
1. Crie um repositório no [GitHub](https://github.com/new).
2. Na sua pasta do projeto, abra o terminal e execute:
   ```bash
   git init
   git add .
   git commit -m "Site Ninho Azul pronto para o ar"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/NINHO_AZUL.git
   git push -u origin main
   ```

## 2. Hospedar no Render
1. Cadastre-se em [render.com](https://render.com/).
2. Clique em **"New +"** no painel de controle e selecione **"Web Service"**.
3. Conecte sua conta do GitHub e selecione o repositório `NINHO_AZUL`.
4. Preencha os campos (o Render deve detectar automaticamente os arquivos):
   - **Name:** `ninho-azul`
   - **Environment:** `Python`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
5. Clique em **"Create Web Service"**.

## 3. Acessar o site
Em poucos minutos, o Render fornecerá um link gratuito (como `ninho-azul.onrender.com`) para você e o Flavio acessarem de qualquer lugar!

---
**Arquivos de Configuração incluídos:**
- `requirements.txt`: Lista as bibliotecas necessárias (Flask e Gunicorn).
- `Procfile`: Comando oficial de execução para o servidor.
- `runtime.txt`: Especifica a versão do Python.
