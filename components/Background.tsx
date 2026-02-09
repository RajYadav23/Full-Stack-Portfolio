export default function Background() {
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full z-[-2]">
        <div className="absolute inset-0 bg-cyber-black" />
      </div>
      <div className="fixed top-0 left-0 w-full h-full z-[-1] grid-bg pointer-events-none" />
    </>
  )
}
