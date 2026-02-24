import Header from "../components/Header"

function NotFoundPage({ cart }) {
  return (
    <>
      <Header cart={cart} />
      <div>
        404. Page not found
      </div>
      <img src="/404.png" />
    </>
  )
}

export default NotFoundPage