import { Container } from "./styles";

export function SkeletronProduct() {
  return (
    <Container>
      <div className="animate-pulse">
        <div>
          <div className="skeleton-box skeleton-image"></div>
          <div className="skeleton-box skeleton-title"></div>
          <div className="skeleton-box skeleton-text"></div>

          <div className="skeleton-row">
            <div className="skeleton-avatar"></div>
            <div className="skeleton-box skeleton-name"></div>
          </div>

          <div className="skeleton-button"></div>
        </div>
      </div>
    </Container>
  );
}
