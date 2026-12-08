const convertButton = document.querySelector("button#convertButton");
const currencySign = document.querySelector("select#convertTo");

function convertValues() {
  const inputCurrencyValue = document.querySelector(
    "input#currencyValue",
  ).value;

  const currencyValueToConvert = document.querySelector(
    "p#currency-value-to-convert",
  );
  const currencyValueConverted = document.querySelector("p#currency-value");
  const flagImage = document.querySelector("img#flag-image");
  const currencyName = document.querySelector("p#currency-name");

  const currencies = {
    dolar: { name: "Dólar Americano", rate: 5.7, locale: "en-US", code: "USD" },
    euro: { name: "Euro", rate: 6.18, locale: "de-DE", code: "EUR" },
    libra: { name: "Libra", rate: 7.41, locale: "en-GB", code: "GBP" },
    bitcoin: { name: "Bitcoin", rate: 267621, isCrypto: true },
  };

  const currentCurrency = currencies[currencySign.value];
  const convertedValue = inputCurrencyValue / currentCurrency.rate;

  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(inputCurrencyValue);

  if (currentCurrency.isCrypto) {
    const formattedCrypto = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
    }).format(convertedValue);

    currencyValueConverted.innerText = `₿ ${formattedCrypto}`;
  } else {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
      currentCurrency.locale,
      {
        style: "currency",
        currency: currentCurrency.code,
      },
    ).format(convertedValue);
  }

  flagImage.src = `assets/${currencySign.value}.png`;
  currencyName.innerHTML = currentCurrency.name;
}

currencySign.addEventListener("change", convertValues);
convertButton.addEventListener("click", convertValues);
