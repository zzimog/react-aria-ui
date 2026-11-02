import { RovingGroup } from '@lib';

function App() {
  return (
    <>
      <RovingGroup>
        <RovingGroup.Item>1</RovingGroup.Item>
        <RovingGroup.Item>2</RovingGroup.Item>
        <RovingGroup.Item disabled>3</RovingGroup.Item>
        <RovingGroup.Item>4</RovingGroup.Item>
        <RovingGroup.Item>5</RovingGroup.Item>
      </RovingGroup>
      <br />
      <RovingGroup orientation="horizontal" style={{ display: 'flex' }}>
        <RovingGroup.Item>1</RovingGroup.Item>
        <RovingGroup.Item>2</RovingGroup.Item>
        <RovingGroup.Item>3</RovingGroup.Item>
      </RovingGroup>
    </>
  );
}

export default App;
