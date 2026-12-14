import { defineMermaidSetup } from '@slidev/types'

// Цвета диаграмм под палитру Moscow DrinkUp
export default defineMermaidSetup(() => {
  return {
    theme: 'base',
    themeVariables: {
      background: '#171717',
      textColor: '#fafafa',
      fontFamily: 'Lexend Deca, ui-sans-serif, sans-serif',
      fontSize: '15px',

      primaryColor: '#232323',
      primaryBorderColor: '#ff9f2e',
      primaryTextColor: '#fafafa',
      secondaryColor: '#232323',
      secondaryBorderColor: '#38e1ff',
      secondaryTextColor: '#fafafa',
      tertiaryColor: '#232323',
      tertiaryBorderColor: '#ff6159',
      tertiaryTextColor: '#fafafa',

      lineColor: '#ff9f2e',
      edgeLabelBackground: '#171717',
    },
  }
})
