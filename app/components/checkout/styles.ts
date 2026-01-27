import { motion } from "framer-motion";
import styled from "styled-components";

export const ContainerCheckout = styled(motion.aside)`
  background: #232323;
  position: fixed;
  right: 0;
  top: 0;
  max-width: 679px;
  width: 100%;
  min-height: 100vh;
  box-shadow: -29px 0px 9.8px 0px #0000001a;
  border-radius: 5px;
  padding: 50px 30px;

  & .header {
    display: flex;
    gap: 60px;
    align-items: center;
    max-width: 550px;
    margin: 0 auto;

    .circle {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #373737;
      display: flex;
      justify-content: center;
      align-items: center;
      border: none;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

      & svg {
        stroke: #ff8310;
      }

      &:hover {
        background: ${(props) => props.theme["base-button"]};

        & svg {
          stroke: #fff;
        }
      }
    }

    .title {
      font-size: 24px;
      font-weight: 500;
    }
  }

  max-height: 800px;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  &::-webkit-scrollbar-track {
    background: #cccccc;
    border-radius: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: #232323;
    border-radius: 8px;
  }
`;

export const ContanerCards = styled.div`
  margin-top: 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
export const ContentFinished = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  .content_total {
    margin-top: 50px;
    display: flex;
    justify-content: space-between;

    .total {
      font-size: 24px;
      font-weight: 700;
    }

    .flex {
      display: flex;
      align-items: center;
      gap: 8px;

      p {
        font-weight: 600;
        font-size: 24px;
      }
    }
  }

  .flex_btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;

    & svg {
      animation: rotation 1s linear infinite;
    }

    @keyframes rotation {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  }
`;

export const EmptyCart = styled.div`
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 12px;

  h3 {
    font-weight: 500;
  }
`;
