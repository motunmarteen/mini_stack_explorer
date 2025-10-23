# Stacks Blockchain Explorer

A modern, full-featured blockchain explorer for the Stacks network built with Next.js, TypeScript, and Tailwind CSS. This project was developed as part of the LearnWeb3 Stacks Developer Degree program in October 2025.

## 🚀 Features

- **Wallet Integration**: Connect with Stacks wallets (Leather, Xverse)
- **Transaction History**: View detailed transaction history for any Stacks address
- **Transaction Types**: Support for all Stacks transaction types:
  - Coinbase transactions
  - Token transfers (STX)
  - Smart contract deployments
  - Contract function calls
  - Microblock transactions
- **Real-time Data**: Live data from Hiro's Stacks API
- **Responsive Design**: Modern UI with Tailwind CSS
- **Type Safety**: Full TypeScript implementation
- **Pagination**: Load more transactions dynamically

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Stacks SDK (@stacks/connect, @stacks/transactions)
- **Icons**: Lucide React
- **API**: Hiro Stacks API

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd stacks-block-explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── [address]/         # Dynamic route for address pages
│   ├── layout.tsx         # Root layout with navbar
│   └── page.tsx          # Homepage
├── components/            # React components
│   ├── navbar.tsx        # Navigation with search
│   ├── txn-details.tsx   # Individual transaction display
│   └── txns-list.tsx     # Transaction list with pagination
├── hooks/                # Custom React hooks
│   └── use-stacks.ts     # Wallet connection hook
└── lib/                  # Utility functions
    ├── fetch-address-transactions.ts  # Hiro API integration
    └── stx-utils.ts      # Address/transaction utilities
```

## 🔧 Key Components

### Wallet Connection (`use-stacks.ts`)
Custom React hook that manages wallet connection state and provides:
- `userData`: Current user's wallet information
- `connectWallet()`: Function to initiate wallet connection
- `disconnectWallet()`: Function to disconnect wallet

### Transaction Display (`txn-details.tsx`)
Displays individual transactions with:
- Transaction type icons
- Formatted amounts and addresses
- Block information and timestamps
- Links to external explorers

### Address Search (`navbar.tsx`)
Search functionality that:
- Validates Stacks addresses
- Redirects to address-specific pages
- Provides quick access to connected wallet

## 🌐 API Integration

The application integrates with Hiro's Stacks API to fetch:
- Transaction history for any address
- Real-time blockchain data
- Transaction details and metadata

## 🎨 UI/UX Features

- **Dark Theme**: Modern dark interface
- **Responsive Design**: Works on all device sizes
- **Loading States**: Smooth loading indicators
- **Error Handling**: Graceful error management
- **Accessibility**: Keyboard navigation and screen reader support

## 🔒 Security Features

- **Address Validation**: Ensures only valid Stacks addresses are processed
- **Session Management**: Secure wallet session handling
- **Error Boundaries**: Prevents crashes from invalid data

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Heroku

## 📚 LearnWeb3 Course

This project was developed as part of the **LearnWeb3 Stacks Developer Degree** program. The course covers:

- Stacks blockchain fundamentals
- Smart contract development with Clarity
- Frontend integration with Stacks
- Wallet connection patterns
- API integration best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- LearnWeb3 for the comprehensive Stacks course
- Hiro Systems for the excellent Stacks API
- The Stacks community for ongoing support
- Next.js team for the amazing framework

## 📞 Contact

- **Developer**: Marteen Motun Mubaraq
- **website**: www.motunmarteen.tech
- **GitHub**: [@motunmarteen](https://github.com/motunmarteen)
- **LinkedIn**: [Marteen Motun Mubaraq](https://linkedin.com/in/motunmarteen)

---

**Built with ❤️ for the Stacks ecosystem**

*Completed as part of LearnWeb3 Stacks Developer Degree - October 2025*