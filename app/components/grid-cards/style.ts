import styled from "styled-components";

export const GridContainer = styled.div`
  max-width: 1455px;
  margin: 150px auto 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(345px, 1fr));
  row-gap: 10px;
  place-items: center;
`;

export const FootherButton = styled.div`
  max-width: 403px;
  margin: 60px auto 0 auto;
  display: flex;
  gap: 10px;
  flex-direction: column;
  justify-content: center;
  padding-bottom: 50px;

  .content_bar {
    background: ${(props) => props.theme["base-button-default"]};
    border-radius: 8px;
    .progress-bar {
      height: 10px;
      background: #e5e7eb;
      border-radius: 8px;
      transition: width 0.3s ease;
      background: ${(props) => props.theme["base-button"]};
    }
  }

  @media (max-width: 768px) {
    max-width: 345px;
  }
`;
