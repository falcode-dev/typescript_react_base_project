import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <h1>PartsPortal Search</h1>
        <p>アプリケーションのコンテンツをここに追加します</p>
      </div>
    </QueryClientProvider>
  )
}

export default App
