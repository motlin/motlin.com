import React, {useEffect} from "react";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";

const target = "https://levi.motlin.com/grid-lines";

// Grid Lines moved to Levi's site; this keeps old links working.
export default function LinesRedirect()
{
	useEffect(() =>
	{
		window.location.replace(target);
	}, []);

	return (
		<>
			<Head>
				<meta httpEquiv="refresh" content={`0; url=${target}`} />
				<link rel="canonical" href={target} />
			</Head>
			<p>
				Grid Lines moved to <Link to={target}>{target}</Link>.
			</p>
		</>
	);
}
