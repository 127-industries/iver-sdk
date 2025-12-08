type GetData = () => any

export class IVerComponentController {
  private id: string
  private componentRegistry: Map<string, GetData> = new Map<string, GetData>()

  constructor(id: string) {
    this.id = id
  }

  public getId() {
    return this.id
  }

  public register(id: string, getData: GetData) {
    this.componentRegistry.set(id, getData)
  }

  public unregister(id: string): void {
    this.componentRegistry.delete(id)
  }

  public clearRegistry(): void {
    this.componentRegistry.clear()
  }

  public getIdentityData<T extends { score: number; status: 'verified' | 'failed' }>(): T {
    let structuredData = this.getVerificationResult()

    for (const [_, getData] of this.componentRegistry.entries()) {
      structuredData = {
        ...structuredData,
        ...getData()
      }
    }

    return structuredData as T
  }

  public updateData<T>(id: string, data: T) {
    this.componentRegistry.set(id, () => data)
  }

  private getVerificationResult() {
    const random = Math.random()
    let score: number

    if (random < 0.3) {
      score = Math.floor(Math.random() * 50)
    } else {
      score = Math.floor(Math.random() * 51) + 50
    }

    const status = score < 50 ? 'failed' : 'verified'

    return {
      score,
      status
    }
  }
}
