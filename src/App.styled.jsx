import styled from "styled-components"

export const Container = styled.div`
// padding: 24px;
padding: ${props => props.theme.spacing(6)};
background-color: ${props => props.theme.colors.blue};
border-radius: 15px; 
`