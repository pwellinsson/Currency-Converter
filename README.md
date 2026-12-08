# 💱 Conversor de Moedas

Um aplicativo web simples, intuitivo e responsivo desenvolvido para realizar a conversão de valores em **Real Brasileiro (BRL)** para outras moedas internacionais e criptomoedas de forma rápida e visual.

---

## ✨ Funcionalidades

- **Conversão Instantânea:** Converte valores de Real (R$) para:
  - 🇺🇸 **Dólar Americano (USD)**
  - 🇪🇺 **Euro (EUR)**
  - 🇬🇧 **Libra Esterlina (GBP)**
  - ₿ **Bitcoin (BTC)**
- **Atualização Dinâmica:** O cálculo, o nome da moeda e a bandeira/ícone correspondente são atualizados automaticamente ao clicar no botão de conversão ou ao alterar a moeda selecionada.
- **Formatação Internacional:** Utiliza a API nativa `Intl.NumberFormat` do JavaScript para exibir os símbolos e casas decimais corretamente de acordo com o padrão de cada moeda.
- **Design Responsivo:** Interface adaptada tanto para computadores quanto para dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da página.
- **CSS3:** Estilização moderna com variáveis CSS (`:root`), Flexbox e Media Queries para responsividade.
- **JavaScript (Vanilla):** Manipulação do DOM, eventos (`click` e `change`) e lógica de conversão monetária.
- **Google Fonts:** Tipografia utilizando a fonte _Roboto_.

---

## 📂 Estrutura de Pastas

```text
📁 conversor-de-moedas/
 ├── 📄 index.html       # Estrutura principal e lógica JavaScript
 ├── 📄 style.css        # Estilos e responsividade
 └── 📁 assets/          # Imagens, bandeiras e ícones utilizados
      ├── conversor.gif
      ├── brasil.png
      ├── dolar.png
      ├── euro.png
      ├── libra.png
      ├── bitcoin.png
      └── Vector.png
```

---

## 🚀 Como Executar o Projeto

1. Clone este repositório ou baixe os arquivos:
   ```bash
   git clone https://github.com/seu-usuario/nome-do-repositorio.git
   ```
2. Certifique-se de que a pasta `assets/` contenha todas as imagens referenciadas no código.
3. Abra o arquivo `index.html` diretamente no seu navegador de preferência.

---

## 📌 Observação sobre as Cotações

> _Nota: As taxas de câmbio utilizadas neste projeto são valores estáticos definidos diretamente no código para fins de estudo e demonstração._

---

Desenvolvido por **[Pedro Wellinsson](https://github.com/pwellinsson)** 🚀
