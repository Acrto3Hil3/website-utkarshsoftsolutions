// A new entry automatically gets an index listing, reading page and related service link.
export type Article = {
  slug: string; category: string; title: string; intro: string; image: string; related: string
  sections: [string, string][]
}
export const articles: Article[] = [
  {
    slug: 'brief-a-software-project', category: 'Product planning', title: 'How to brief a software project in one page', image: 'leaves', related: 'custom-software',
    intro: 'A useful brief gives a team enough context to make decisions. Start with a task someone needs to finish, not a list of screens.',
    sections: [
      ['Name the task', 'Describe one person, the event that starts their work and the outcome they need. “A buyer needs to check a supplier invoice against goods received” tells a designer more than “we need an invoice page.”'],
      ['Map the handoffs', 'Write down who supplies the information, where it lives and who checks the result. Include one real exception, such as an invoice that covers two deliveries. Use anonymised examples rather than customer records.'],
      ['Draw the first boundary', 'Separate what must work on launch day from what can wait. For the buyer, a first version might compare quantities and flag differences. A supplier portal could come later.'],
      ['Agree on acceptance', 'End the brief with a test another person can run. For example: enter a delivery with one missing item, match the invoice and confirm the difference is visible before approval. Note any timing or budget constraints alongside that test.'],
    ],
  },
  {
    slug: 'trace-stock-movements', category: 'Operations', title: 'Before building an inventory dashboard, trace one item', image: 'commerce', related: 'inventory',
    intro: 'A final stock count can hide several different stories. Follow a single item through a warehouse to see what your system needs to record.',
    sections: [
      ['Start with a receipt', 'Pick a product that comes in more than one variation. Write down its identifier, quantity, receiving location and source document. Ask what happens when a box arrives damaged or the label cannot be scanned.'],
      ['Distinguish movement from sale', 'Moving an item from a shelf to a packing station changes its location, not necessarily its ownership. Keep physical quantity, reserved quantity and available quantity distinct in the workflow.'],
      ['Walk the return path', 'Follow a returned item back to the order. Decide who inspects it and when it becomes saleable again. If the answer is unclear, a workflow decision is needed before a dashboard can display a meaningful number.'],
    ],
  },
  {
    slug: 'ai-review-checkpoint', category: 'AI integration', title: 'Where a person belongs in an AI workflow', image: 'ai', related: 'ai-integrations',
    intro: 'When software extracts information from a document, the important design decision is often what happens when the answer is uncertain.',
    sections: [
      ['Separate reading from acting', 'Extracting an amount and approving a payment are different jobs. Keep extracted information in a draft until a defined set of checks has been completed.'],
      ['Design a useful review', 'Show the source alongside the suggested value. Mark missing fields and conflicting totals, and let a reviewer correct the value without retyping the entire document.'],
      ['Test the exceptions', 'Prepare a small set of examples with known answers. Include duplicates, low-quality images and unusual layouts. Review the kinds of mistakes, not just the number of correct fields, before deciding which actions to automate.'],
    ],
  },
]
