import styled from "styled-components";

export const ContainerHeader = styled.div`
  padding: 20px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #ffffff36;
  position: fixed;
  width: 100%;
  top: 0;
`;

export const ContainerBag = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;

  & p {
    font-size: 20px;
    font-weight: 400;
  }
`;
