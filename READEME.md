Monitoramento de Sensores IoT - Dashboard Mobile

  Este projeto foi desenvolvido para a disciplina de Desenvolvimento de Sistemas Móveis e   
  Embarcados da Universidade Federal de Santa Catarina (UFSC). O objetivo é fornecer uma    
  interface mobile moderna para a visualização de dados coletados por sensores em tempo     
  real.

  O ecossistema consiste em um servidor backend que recebe sinais de dispositivos embarcados
  e armazena no MongoDB, e um aplicativo mobile desenvolvido com React Native/Expo que      
  consome essa API para gerar relatórios visuais.

   Funcionalidades

   - Dashboard de Ativações: Gráfico de linha interativo que agrupa ativações por hora.     
   - Filtro Temporal: Seleção de data específica para análise histórica de eventos.
   - Tabela de Dados: Listagem detalhada de logs (Timestamp, Device ID e Status).
   - Sincronização em Tempo Real: Atualização via Pull-to-Refresh e integração direta com o 
     backend.
   - Design Adaptativo: Interface construída com Material Design (React Native Paper).      

   Tecnologias Utilizadas

  Mobile
   - React Native & Expo (TypeScript)
   - React Native Chart Kit (Visualização de dados)
   - Axios (Consumo de API)
   - Date-fns (Manipulação de datas)

  Backend & Database (Referência)
   - Node.js & Express
   - MongoDB Atlas (Armazenamento em nuvem)
   - Mongoose (Modelagem de dados)

Como Executar o App

   1. Clonar o repositório:

   1    git clone https://github.com/seu-usuario/embarcados-expo.git
   2    cd embarcados-expo

   2. Instalar dependências:
   1    npm install

   3. Iniciar o Expo:

   1    npx expo start

   4. Visualizar:
     Escaneie o QR Code com o app Expo Go (Android/iOS) ou utilize um emulador.
