import styled from "styled-components";

export const Card = styled.li`
  width: 20%;
  position: relative;
  border: ${(props) => `2px dashed ${props.theme.colors.white}`};
  border-radius: 4px;
  padding-top: ${(props) => props.theme.spacing(11)};
  padding-bottom: ${(props) => props.theme.spacing(5)};
  padding-left: ${(props) => props.theme.spacing(3)};
  padding-right: ${(props) => props.theme.spacing(3)};
`;

export const EventName = styled.h2`
  font-size: 15px;
  color: ${(props) => props.theme.colors.white};
  font-weight: 600;
  text-transform: uppercase;
`;

export const Info = styled.p`
  display: flex;
  align-items: center;
  column-gap: 5px;
  font-size: 13px;
  font-weight: 400;
  color: ${(props) => props.theme.colors.secondaryText};

  svg {
    display: block;
    color: ${(props) => props.theme.colors.secondaryText};
  }
`;

export const Badge = styled.span`
position: absolute;
top: 4px;
right: 4px;
padding: 4px;
border-radius: 4px;
background-color: ${
    ({ eventType, theme }) => {
    switch (eventType) {
        case "free": 
            return theme.colors.green;
        case "paid": 
            return theme.colors.red;
        case "vip": 
            return theme.colors.primaryText;
        default: 
            return theme.colors.black
    }
    }
};
color: ${
    ({ eventType, theme }) => {
    switch (eventType) {
        case "free": 
            return theme.colors.white;
        case "paid": 
            return theme.colors.white;
        case "vip": 
            return theme.colors.white;
        default: 
            return theme.colors.black
    }
    }
}
`