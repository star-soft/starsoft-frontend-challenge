import styled from "styled-components";

export const CardContainer = styled.div`
  max-width: 345px;
  width: 100%;
  background-color: ${(props) => props.theme["base-card"]};
  border-radius: 8px;
  padding: 19px;
`;

export const ContainerImage = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
  background: ${(props) => props.theme["base-card-image"]};
  padding: 26px 0;
  border-radius: 8px;

  & img {
    border-radius: 8px;
  }
`;

export const ContentDescription = styled.div`
  margin: 25px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;

  & div:first-child {
    display: flex;
    flex-direction: column;
    gap: 6px;
    & h1 {
      font-size: 18px;
      font-weight: 500;
    }

    & p {
      color: ${(props) => props.theme["base-label"]};
      font-weight: 300;
      font-size: 12px;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
    }
  }

  & div.price {
    display: flex;
    align-items: center;
    color: red;
    gap: 10px;

    & p {
      font-size: 20px;
      color: ${(props) => props.theme["base-title"]};
    }
  }
`;
