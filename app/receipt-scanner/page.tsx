'use client'

import { useState } from 'react'
import { AppLayout } from '@/components/app-layout'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import Tesseract from 'tesseract.js'
import { addDoc, collection } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'


export default function ReceiptScannerPage() {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      setFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0])
    }
  }

  const handleScan = async () => {
  if (!file) return

  setLoading(true)
  setError('')

  try {
    const {
      data: { text },
    } = await Tesseract.recognize(file, 'eng', {
      logger: (m) => console.log(m),
    })

    console.log('OCR Text:', text)

    const lines = text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    // Merchant = first meaningful line
    const merchant = lines[0] || 'Unknown Merchant'

    // Find all decimal numbers
    const amounts = text.match(/\d+\.\d{2}/g) || []

    // Use largest value as total
    const amount =
      amounts.length > 0
        ? Math.max(...amounts.map(Number))
        : 0

    // Find date
    const dateMatch = text.match(
      /\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/
    )

    const date = dateMatch
  ? (() => {
      const [day, month, year] = dateMatch[0].split('/')
      return new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
      ).toISOString()
    })()
  : new Date().toISOString()

    // Extract possible item lines
    const items: any[] = []

    for (const line of lines) {
      const priceMatch = line.match(/(\d+\.\d{2})$/)

      if (priceMatch) {
        const price = parseFloat(priceMatch[1])

        const name = line
          .replace(priceMatch[1], '')
          .trim()

        if (
          name.length > 2 &&
          !name.toLowerCase().includes('total') &&
          !name.toLowerCase().includes('tax') &&
          !name.toLowerCase().includes('cgst') &&
          !name.toLowerCase().includes('sgst')
        ) {
          items.push({
            name,
            price,
          })
        }
      }
    }

    setResult({
      merchant,
      amount,
      date,
      category: 'Other',
      rawText: text,
      items,
    })
  } catch (error) {
    console.error(error)
    setError('Failed to scan receipt')
  } finally {
    setLoading(false)
  }
}
const handleAddExpense = async () => {
  if (!result) return

  try {
    await addDoc(collection(db, 'expenses'), {
  userId: auth.currentUser?.uid,

  merchant: result.merchant,
  amount: result.amount,
  category: result.category,
  date: result.date,
  items: result.items,
  rawText: result.rawText,

  createdAt: new Date(),
})

    alert('Expense Added Successfully')

    setResult(null)
    setFile(null)
  } catch (error) {
    console.error('Error adding expense:', error)
    alert('Failed to add expense')
  }
}

  return (
    <AppLayout>
      <Navbar />
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Receipt Scanner</h1>
          <p className="text-muted-foreground">Upload receipts and let AI extract expense details</p>
        </div>

        <div className="max-w-2xl">
          {!result ? (
            <>
              {/* Upload Area */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="bg-card border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors mb-6"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Upload className="text-primary" size={32} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Upload Receipt</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Drag and drop your receipt image here or click to browse
                    </p>
                    <label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <span className="cursor-pointer inline-flex items-center justify-center border border-border rounded-lg px-4 py-2 text-sm font-medium hover:bg-primary/10">
                        Choose File
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Selected File */}
              {file && (
                <div className="bg-card border border-border rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Selected File</p>
                      <p className="font-semibold">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setFile(null)
                        setError('')
                      }}
                    >
                      Change
                    </Button>
                  </div>
                  <Button
                    onClick={handleScan}
                    disabled={loading}
                    className="w-full gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Scanning Receipt...
                      </>
                    ) : (
                      <>
                        <Upload size={18} />
                        Scan Receipt
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Tips */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                <h3 className="font-semibold mb-3">Tips for best results:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Make sure the receipt is well-lit and in focus</li>
                  <li>• Avoid shadows and glare on the receipt</li>
                  <li>• Supported formats: JPG, PNG, PDF</li>
                  <li>• Maximum file size: 10 MB</li>
                </ul>
              </div>
            </>
          ) : (
            <>
              {/* Results */}
              <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
                <div className="bg-primary/5 border-b border-border p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-primary" size={24} />
                    <div>
                      <p className="text-sm text-muted-foreground">Receipt Scanned Successfully</p>
                      <p className="font-semibold text-lg">{result.merchant}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  {/* Amount */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Amount</p>
                    <p className="text-4xl font-bold">
  ₹{result.amount.toFixed(2)}
</p>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date</p>
                      <p className="font-medium">{new Date(result.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-1">Category</label>
                      <select
                        defaultValue={result.category}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm"
                      >
                        <option>Food & Dining</option>
                        <option>Transportation</option>
                        <option>Shopping</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Items */}
<div>
  <p className="text-sm font-semibold mb-3">Items</p>

  <div className="space-y-2">
    {result.items.length > 0 ? (
      result.items.map((item: any, idx: number) => (
        <div
          key={idx}
          className="flex justify-between text-sm p-2 bg-muted/30 rounded"
        >
          <span>{item.name}</span>
          <span>₹{item.price.toFixed(2)}</span>
        </div>
      ))
    ) : (
      <p className="text-sm text-muted-foreground">
        No items detected
      </p>
    )}
  </div>
</div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Description (optional)</label>
                    <input
                      type="text"
                      placeholder="Add a note..."
                      className="w-full bg-background border border-border rounded-lg px-4 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-border p-6 flex gap-2">
                  <Button
  className="flex-1"
  onClick={handleAddExpense}
>
  Add Expense
</Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setResult(null)
                      setFile(null)
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </AppLayout>
  )
}
