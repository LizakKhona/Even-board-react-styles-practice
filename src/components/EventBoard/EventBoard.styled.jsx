import styled from "styled-components";

export const Board = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding-left: ${(props) => props.theme.spacing(4)};
  padding-right: ${(props) => props.theme.spacing(4)};
  justify-content: center;
`;