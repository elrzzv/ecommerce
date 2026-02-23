import { it, expect, describe, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import userEvent from '@testing-library/user-event'
import axios from 'axios' //fake version
import { PaymentSummary } from './PaymentSummary'

vi.mock('axios');

describe('PaymentSummary component', () => {
  let paymentSummary;
  let loadCart;
  let user;

  beforeEach(() => {
    paymentSummary = { "totalItems": 2, "productCostCents": 2989, "shippingCostCents": 0, "totalCostBeforeTaxCents": 2989, "taxCents": 299, "totalCostCents": 3288 }

    loadCart = vi.fn();
    user = userEvent.setup();
  });

  it('payment summary details', () => {
    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId('items-cost')
    ).toHaveTextContent('Items (2)');
    expect(
      screen.getByTestId('items-cost')
    ).toHaveTextContent('$29.89');
    expect(
      screen.getByTestId('shipping-cost')
    ).toHaveTextContent('$0.00');
    expect(
      screen.getByTestId('before-tax-cost')
    ).toHaveTextContent('$29.89');
    expect(
      screen.getByTestId('tax-cost')
    ).toHaveTextContent('$2.99');
    expect(
      screen.getByTestId('total-cost')
    ).toHaveTextContent('$32.88');
  });

  it('place order button', async() => {
    function Location() {
      const location = useLocation();
      return (
        <div data-testid="url-path">
          {location.pathname}
        </div>
      )
    }

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);
    
    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();

    const location = screen.getByTestId('url-path');
    expect(location).toHaveTextContent('/orders');

  })
})