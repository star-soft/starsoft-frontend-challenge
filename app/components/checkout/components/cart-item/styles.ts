import styled from "styled-components";

export const Cart = styled.div`
  & .content {
    display: flex;
    gap: 30px;
    background-color: #2b2b2b;
    padding: 17px 30px;
    border-radius: 8px;

    .image {
      background-color: #22232c;
      width: 161px;
      height: 161px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        border-radius: 8px;
      }
    }

    .content_info {
      display: flex;
      flex-direction: column;
      flex: 1;
      justify-content: space-between;

      .title {
        font-weight: 500;
        font-size: 18px;
      }

      .description {
        color: ${(props) => props.theme["base-label"]};
        font-weight: 300;
        font-size: 12px;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
      }

      .price {
        display: flex;
        align-items: center;
        gap: 10px;

        strong {
          font-size: 20px;
        }
      }

      .foother {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .content_buttons {
          background: #232323;
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 115px;
          width: 100%;
          padding: 12px 16px;
          border-radius: 8px;
          button {
            background-color: transparent;
            border: none;
            cursor: pointer;
            color: ${(props) => props.theme["base-title"]};
            font-size: 16px;
          }

          .count_wrapper {
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          strong {
            font-size: 14px;
          }
        }

        .trash {
          background: ${(props) => props.theme["base-button"]};
          border: none;
          color: white;
          cursor: pointer;
          width: 43px;
          height: 43px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      }
    }

    button {
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  }

  @media (max-width: 767px) {
    & .content {
      flex-direction: column;
      gap: 14px;

      .content_info {
        gap: 10px;
      }
    }
  }
`;
