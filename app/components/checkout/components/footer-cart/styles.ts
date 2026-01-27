import styled from "styled-components";

export const ContentFinished = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding-bottom: 40px;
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
