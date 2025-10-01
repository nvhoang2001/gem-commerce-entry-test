declare module "*.svg?react" {
	const ReactComponent: React.FC<React.SVGProps<SVGSVGElement> & { title?: string }>;
	export default ReactComponent;
}
declare global {}
