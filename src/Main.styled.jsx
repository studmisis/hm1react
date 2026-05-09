import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  background-color: #2D2950;
}

body {
  width: 1100px;
  margin: 0 auto;
  font-family: 'Times New Roman', Times, serif;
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
  color: #fff;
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
`;

export default GlobalStyle;
