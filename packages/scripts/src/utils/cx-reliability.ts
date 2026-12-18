/** Cache identity deliberately preserves option order and image URLs. */
export interface QuestionCacheContext {
	type: string;
	options: string;
	imageUrls?: string[];
	forceRefresh?: boolean;
}

export function questionCacheIdentity(title: string, context: QuestionCacheContext): string {
	return JSON.stringify({
		version: 2,
		title: title.trim(),
		type: context.type,
		options: context.options,
		imageUrls: context.imageUrls || []
	});
}

export function hasQuestionContent(element: HTMLElement): boolean {
	return !!element.textContent?.trim() || element.matches('img') || element.querySelector('img') !== null;
}

/** Remove only known metadata; never blindly delete the first image or sentence. */
export function stripQuestionMetadata(element: HTMLElement): HTMLElement {
	const clone = element.cloneNode(true) as HTMLElement;
	for (let count = 0; count < 2; count++) {
		const first = clone.firstChild;
		if (
			!first ||
			(first.nodeType === 1 && ((first as Element).matches('img') || (first as Element).querySelector('img')))
		)
			break;
		const text = first.textContent?.trim() || '';
		if (
			!text ||
			/^\d+[.、．)）]?\s*$/.test(text) ||
			/^[（(【[]?(?:单选|多选|判断|填空|简答|阅读理解|完形填空)题?(?:[,，\s]+\d+(?:\.\d+)?分)?[）)】\]]?$/.test(text)
		) {
			first.remove();
		} else break;
	}
	return clone;
}

export function questionImageUrls(elements: (HTMLElement | undefined)[]): string[] {
	const urls: string[] = [];
	for (const element of elements) {
		if (!element) continue;
		const images = element.matches('img') ? [element as HTMLImageElement] : Array.from(element.querySelectorAll('img'));
		for (const image of images) {
			const raw =
				image.currentSrc ||
				image.getAttribute('data-src') ||
				image.getAttribute('data-original') ||
				image.getAttribute('src') ||
				'';
			if (!raw) continue;
			try {
				const url = new URL(raw, image.baseURI).href;
				if (!urls.includes(url)) urls.push(url);
			} catch {
				/* Invalid image URLs remain visibly unresolved. */
			}
		}
	}
	return urls;
}

/** Use live properties; checked attributes may describe only the initial state. */
export function isCxOptionSelected(option: HTMLElement): boolean {
	const container = option.closest('li') || option.parentElement || option;
	const input = container.querySelector<HTMLInputElement>('input[type="radio"], input[type="checkbox"]');
	return (
		!!input?.checked ||
		container.getAttribute('aria-checked') === 'true' ||
		option.getAttribute('aria-checked') === 'true' ||
		container.querySelector('[class*="check_answer"]') !== null
	);
}
