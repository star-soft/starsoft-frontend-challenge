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
`;

export const ContentDescription = styled.div`
  margin-top: 25px;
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
    gap: 10px;

    & p {
      font-size: 20px;
      color: ${(props) => props.theme["base-title"]};
    }
  }
`;

export const Button = styled.div<{ variant: "primary" | "secondary" }>`
  margin-top: 20px;
  background: ${(props) =>
    props.variant === "primary"
      ? props.theme["base-button"]
      : props.theme["base-button-default"]};
  padding: 10px 26px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    opacity: 0.8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
    transform: scale(0.98);
  }
`;
