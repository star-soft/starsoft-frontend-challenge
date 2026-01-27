import styled from "styled-components";

export const BaseButton = styled.button<{ variant: "primary" | "secondary" }>`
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
  width: 100%;
  color: ${(props) => props.theme["base-title"]};
  border: none;

  &:hover {
    opacity: 0.8;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
