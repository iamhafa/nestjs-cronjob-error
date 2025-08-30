import { Injectable } from '@nestjs/common';
import { CronExpression, SchedulerRegistry } from '@nestjs/schedule';
import { CronJob } from 'cron';

@Injectable()
export class AppService {
	constructor(private readonly schedulerRegistry: SchedulerRegistry) {}

	doSomething() {
		const job = new CronJob(CronExpression.EVERY_10_HOURS, () => {
			// do something in here
		});

		this.schedulerRegistry.addCronJob('do_something', job);
		job.start();
	}
}
