import styled from "styled-components";

export const Container = styled.div`
  background-color: #ffffff;
  padding: 16px;
  border-radius: 12px;
  width: 345px;

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  .skeleton-box {
    background-color: #e5e7eb;
    border-radius: 12px;
  }

  .skeleton-image {
    height: 192px;
    width: 100%;
    margin-bottom: 16px;
  }

  .skeleton-title {
    height: 24px;
    width: 75%;
    margin-bottom: 8px;
  }

  .skeleton-text {
    height: 16px;
    width: 100%;
    margin-bottom: 8px;
  }

  .skeleton-row {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }

  .skeleton-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    margin-right: 8px;
    background-color: #e5e7eb;
  }

  .skeleton-name {
    height: 24px;
    width: 25%;
  }
  .skeleton-button {
    height: 40px;
    width: 100%;
    background-color: #d1d5db;
    border-radius: 12px;
  }
`;
