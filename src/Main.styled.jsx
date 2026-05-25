import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    --color-bg: #2d2950;
    --color-accent: #00f4aa;
    --color-text: #fff;
    --color-text-on-accent: #2d2950;
    --radius-sm: 5px;
    --radius-md: 10px;

    background-color: var(--color-bg);
  }

  body {
    width: 1100px;
    margin: 0 auto;
    font-family: "Times New Roman", Times, serif;
    color: var(--color-text);
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  ul,
  ol,
  li,
  blockquote {
    margin: 0;
    padding: 0;
    color: var(--color-text);
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    width: 100%;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    padding: 0;
    text-transform: inherit;
  }

  input[type="text"],
  input[type="tel"],
  input[type="email"],
  input[type="search"] {
    background-color: var(--color-bg);
    border: 1px solid var(--color-accent);
    border-radius: var(--radius-sm);
    color: var(--color-text);
  }

  input::placeholder {
    color: var(--color-text);
  }
`;

export default GlobalStyle;
