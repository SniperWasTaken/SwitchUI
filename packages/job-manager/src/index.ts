import { EventEmitter } from "events";

export type JobState = "queued" | "processing" | "completed" | "failed";

export interface Job<TInput = unknown, TResult = unknown> {
  id: string;
  type: string;
  input: TInput;
  state: JobState;
  progress: number;
  result?: TResult;
  error?: string;
  createdAt: number;
  updatedAt: number;
}

export type JobHandler<TInput, TResult> = (job: Job<TInput, TResult>, update: (patch: Partial<Job<TInput, TResult>>) => void) => Promise<void>;

export class JobManager extends EventEmitter {
  private jobs = new Map<string, Job<any, any>>();
  private queue: string[] = [];
  private handlers = new Map<string, JobHandler<any, any>>();
  private concurrency: number;
  private running = 0;

  constructor(concurrency = 2) {
    super();
    this.concurrency = concurrency;
  }

  register<TInput, TResult>(type: string, handler: JobHandler<TInput, TResult>) {
    this.handlers.set(type, handler as JobHandler<any, any>);
  }

  getJob<TInput = unknown, TResult = unknown>(id: string): Job<TInput, TResult> | undefined {
    return this.jobs.get(id);
  }

  listJobs(): Job[] {
    return Array.from(this.jobs.values());
  }

  enqueue<TInput, TResult>(type: string, input: TInput, id: string): Job<TInput, TResult> {
    const now = Date.now();
    const job: Job<TInput, TResult> = { id, type, input, state: "queued", progress: 0, createdAt: now, updatedAt: now };
    this.jobs.set(id, job);
    this.queue.push(id);
    this.tick();
    this.emit("enqueued", job);
    return job;
  }

  private async tick() {
    while (this.running < this.concurrency && this.queue.length > 0) {
      const id = this.queue.shift();
      if (!id) break;
      const job = this.jobs.get(id);
      if (!job) continue;
      const handler = this.handlers.get(job.type);
      if (!handler) {
        job.state = "failed";
        job.error = `No handler for job type ${job.type}`;
        this.emit("failed", job);
        continue;
      }
      this.running++;
      job.state = "processing";
      job.updatedAt = Date.now();
      this.emit("started", job);
      const update = (patch: Partial<Job>) => {
        Object.assign(job, patch);
        job.updatedAt = Date.now();
        this.emit("updated", job);
      };
      try {
        await handler(job, update);
        job.state = "completed";
        job.progress = 100;
        job.updatedAt = Date.now();
        this.emit("completed", job);
      } catch (err: any) {
        job.state = "failed";
        job.error = err?.message || String(err);
        job.updatedAt = Date.now();
        this.emit("failed", job);
      } finally {
        this.running--;
      }
    }
  }
}
