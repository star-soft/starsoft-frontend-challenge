import styled from "styled-components";

export const GridContainer = styled.div`
  max-width: 1455px;
  margin: 150px auto 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(345px, 1fr));
  row-gap: 10px;
  place-items: center;
`;
