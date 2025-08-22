import { RichText, useBlockProps } from '@wordpress/block-editor';

export default function save({attributes}) {
	const { content, fontSize, headingLevel = 3 } = attributes;
	const Tagname = `h${headingLevel}`;
	return (
		<div {...useBlockProps.save()}>
			<RichText.Content
				tagName={Tagname}
				className="heading-content"
				value={content}
				style={{
					fontSize: fontSize ? `${fontSize}px` : undefined
				}}
			/>
		</div>
		
	);
}
