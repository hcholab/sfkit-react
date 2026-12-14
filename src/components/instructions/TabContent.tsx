import React from "react";
import { useConfig } from "../../hooks/useConfig";

interface TabContentProps {
  activeTab: string;
  tabType: "workflow" | "config";
}

const TabContent: React.FC<TabContentProps> = ({ activeTab, tabType }) => {
  const { onTerra, dev } = useConfig();
  const tractorConverterCommand = [
    "docker run --rm --pull always --platform linux/amd64 \\",
    "  -v /path/to/your/data:/data -v /path/to/tractor/output:/tractor \\",
    `  --entrypoint python ghcr.io/hcholab/sfkit${dev ? ":dev" : ""} \\`,
    "  /sfkit/sfgwas/scripts/convert_tractor_to_blocks.py \\",
    "  --tractor-prefix /tractor/cohort.chr%d --geno-prefix /data/geno/ch%d --data-path /data",
  ].join("\n");

  return (
    <div className="row tab-content">
      {tabType === "workflow" ? (
        <>
          {/* Workflow content */}
          <div
            className={`container tab-pane fade ${activeTab === "data-mpcgwas" ? "show active" : ""}`}
            id="data-mpcgwas"
          >
            <div className="row mt-3">
              <p>
                For GWAS, each user holds a portion of the horizontally distributed input genotype matrix (in which each
                row is a data sample and the features correspond to SNPs), covariate matrix and phenotype vector. These
                users' local files must be named and formatted as follows:
              </p>
              <div>
                <ul>
                  <li>
                    <code>geno.txt</code> - The genotype matrix, or minor allele dosage matrix, is stored as a
                    tab-separated file in which the SNP values (i.e., features) are encoded as genotype scores (i.e., as
                    0, 1, or 2).
                  </li>
                  <li>
                    <code>pos.txt</code> - This file must accompany the genotype matrix and stores the genomic positions
                    of the SNPs in a 2-columns file where each row contains the chromosome number and the position in
                    the chromosome of the corresponding SNP, separated by a tabulation.
                  </li>
                  <li>
                    <code>cov.txt</code> - A tab-separated file storing the covariate matrix in which each row is a
                    sample, and each column is a covariate, e.g., patient older than 50 years old. We assume all
                    covariates are binary.
                  </li>
                  <li>
                    <code>pheno.txt</code> - The phenotype vector, e.g., containing the infection status of each
                    patient, is stored in a single-column file.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "data-sfgwas" ? "show active" : ""}`}
            id="data-sfgwas"
          >
            <div className="row mt-3">
              <p>
                For this workflow, the input data are similar to those in the previous workflow, except for the
                following differences:
              </p>
              <div>
                <ul>
                  <li>
                    <code>geno/chr[1-22].[pgen|psam|pvar]: </code>
                    The genotype or minor allele dosage matrix is encoded using the PGEN file format for each
                    chromosome. This format has been introduced in the standard
                    <a className="text-decoration-none" href="https://www.cog-genomics.org/plink/2.0/formats">
                      {" "}
                      PLINK2{" "}
                    </a>
                    tool for genomic data processing as an efficient way to store large-scale genomic datasets. Note
                    that this file encodes the genomic positions of the SNPs directly.
                  </li>
                  <li>
                    <code>sample_keep.txt: </code>
                    This file accompanies the genotype matrix and lists the sample IDs from the .psam file to include in
                    the analysis. This file is required to comply with the standard format proposed in PLINK2 (see the
                    --keep option in the PLINK2 documentation).
                  </li>
                  <li>
                    <code>pheno.txt: </code>
                    As before, each line includes the phenotype under study for each sample.
                  </li>
                  <li>
                    <code>cov.txt: </code>
                    Each line includes a tab-separated list of covariates for each sample. Unlike in the previous
                    workflow, the covariates and phenotypes in this workflow are not required to be binary.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "data-sftractor" ? "show active" : ""}`}
            id="data-sftractor"
          >
            <div className="row mt-3">
              <div>
                <p>
                  SF-Tractor takes the same input files as SF-GWAS, which must be in the data directory you register
                  with sfkit:
                </p>
                <ul>
                  <li>
                    <code>geno/ch%d.[pgen|psam|pvar]: </code>
                    The genotypes of each chromosome 1, ..., N (<code>%d</code> stands for the chromosome number),
                    encoded in the
                    <a className="text-decoration-none" href="https://www.cog-genomics.org/plink/2.0/formats">
                      {" "}
                      PLINK2{" "}
                    </a>
                    PGEN file format.
                  </li>
                  <li>
                    <code>sample_keep.txt: </code>
                    The sample IDs from the .psam files to include in the analysis, in the format of the PLINK2
                    --keep option.
                  </li>
                  <li>
                    <code>pheno.txt: </code>
                    Each line includes the phenotypes under study for one sample, one column per phenotype.
                  </li>
                  <li>
                    <code>cov.txt: </code>
                    Each line includes a tab-separated list of covariates for one sample, with exactly as many columns
                    as the Number of Covariates (<code>num_covs</code>) in the Study Parameters.
                  </li>
                  <li>
                    <code>snp_ids.txt</code>, <code>snp_pos.txt</code>, <code>chrom_sizes.txt</code> and{" "}
                    <code>all.gcount.transpose.bin: </code>
                    The variant IDs and positions, the number of variants of each chromosome (one line per chromosome,
                    summing to the Number of Single Nucleotide Polymorphisms, <code>num_snps</code>), and the genotype
                    counts, as produced by the <code>createSnpInfoFiles.py</code> and{" "}
                    <code>computeGenoCounts.py</code> scripts of{" "}
                    <a
                      className="text-decoration-none"
                      href="https://github.com/hcholab/sfgwas"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SF-GWAS
                    </a>
                    .
                  </li>
                </ul>
                <p>
                  <b>Local ancestry files.</b> In addition, a <code>tractor/</code> folder inside the registered data
                  directory must contain three files per chromosome:
                </p>
                <ul>
                  <li>
                    <code>tractor/anc0.hapcount.&lt;b&gt;.bin</code> - the number of haplotypes of ancestry 0 (the
                    local ancestry count).
                  </li>
                  <li>
                    <code>tractor/anc0.dosage.&lt;b&gt;.bin</code> - the number of alternate alleles on the haplotypes
                    of ancestry 0.
                  </li>
                  <li>
                    <code>tractor/anc1.dosage.&lt;b&gt;.bin</code> - the number of alternate alleles on the haplotypes
                    of ancestry 1.
                  </li>
                </ul>
                <p>
                  Here, <code>&lt;b&gt;</code> is the 0-based block index: block <i>b</i> is chromosome <i>b</i>+1,
                  i.e. line <i>b</i>+1 of <code>chrom_sizes.txt</code> (so <code>.0.bin</code> is chromosome 1).
                </p>
                <p>
                  To produce them, run Tractor's{" "}
                  <a
                    className="text-decoration-none"
                    href="https://github.com/Atkinson-Lab/Tractor"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    extract_tracts.py
                  </a>{" "}
                  on each chromosome's phased VCF and RFMix <code>.msp</code> output. Of the files it writes, SF-Tractor
                  needs <code>&lt;prefix&gt;.anc0.hapcount.txt</code>, <code>&lt;prefix&gt;.anc0.dosage.txt</code> and{" "}
                  <code>&lt;prefix&gt;.anc1.dosage.txt</code> (optionally gzipped). Convert them with the converter
                  shipped in the sfkit Docker image:
                </p>
                <pre className="p-2 rounded" style={{ backgroundColor: "#f0f0f0" }}>
                  <code>{tractorConverterCommand}</code>
                </pre>
                <p>
                  <code>%d</code> is replaced by the chromosome number. The converter writes to{" "}
                  <code>/data/tractor/</code> by default (<code>--out-dir</code> changes that), verifies the output
                  sizes and prints a summary. <code>--fill-missing-variants</code> fills the <code>.pvar</code>{" "}
                  variants absent from the Tractor files with missing calls instead of failing, and{" "}
                  <code>--anc1-hapcount</code> optionally checks that Tractor's <code>anc1.hapcount</code> file equals
                  2 minus <code>anc0.hapcount</code>. Without Docker, run{" "}
                  <code>python3 scripts/convert_tractor_to_blocks.py</code> with the same options (and your local
                  paths) from an SF-GWAS checkout; it only needs numpy. The converter enforces the order that
                  SF-Tractor expects:
                </p>
                <ul>
                  <li>
                    Rows (samples) follow the <code>.psam</code> order restricted to <code>sample_keep.txt</code> (as
                    with <code>plink2 --keep --indiv-sort none</code>), i.e. the same order as <code>pheno.txt</code>{" "}
                    and <code>cov.txt</code>. Tractor's sample IDs must match the <code>.psam</code> IIDs (or{" "}
                    <code>FID_IID</code>).
                  </li>
                  <li>
                    Columns (variants) follow each chromosome's <code>.pvar</code> order, i.e. the order of{" "}
                    <code>snp_ids.txt</code>. Every <code>.pvar</code> variant must appear in the Tractor files with
                    the same ID, POS, REF and ALT.
                  </li>
                  <li>
                    Each file holds exactly NUM_INDS × (chromosome size) bytes (int8; negative = missing), NUM_INDS
                    being your Number of Individuals.
                  </li>
                </ul>
                <p>
                  <b>Ancestry labels.</b> The <code>tractor_ancestry_labels</code> study parameter (e.g.{" "}
                  <code>AMR,EUR</code>) names the two ancestries in the results: the first is ancestry 0 (the{" "}
                  <code>anc0</code> files, i.e. local ancestry call 0 in RFMix), the second is ancestry 1. Only
                  two-way admixture (exactly two ancestries) is supported.
                </p>
                <p>
                  <b>Results.</b> Each data party gets <code>out/party&lt;N&gt;/tractor_results.tsv</code> (also in
                  the sfkit <code>out</code> folder), with one row per tested SNP and phenotype, and the columns{" "}
                  <code>CHROM POS ID PHENO</code>, then <code>LAeff_&lt;L0&gt; LAse_&lt;L0&gt; LApval_&lt;L0&gt;</code>{" "}
                  (local ancestry count), <code>beta_&lt;L0&gt; se_&lt;L0&gt; pval_&lt;L0&gt;</code> (ancestry 0
                  dosage), <code>beta_&lt;L1&gt; se_&lt;L1&gt; pval_&lt;L1&gt;</code> (ancestry 1 dosage) and{" "}
                  <code>valid</code>, where <code>&lt;L0&gt;</code> and <code>&lt;L1&gt;</code> are the two labels
                  and <code>PHENO</code> is the 0-based column of <code>pheno.txt</code>. The statistics are NaN where{" "}
                  <code>valid</code> is false, as for SNPs that do not pass the <code>tractor_count_threshold</code>{" "}
                  and <code>tractor_det_tol</code> filters. The raw SF-GWAS outputs stay in the same output
                  directory. The results file is uploaded to the website only if you choose to send your results.
                </p>
                <p>The auxiliary participant (CP0) does not register any data.</p>
              </div>
            </div>
          </div>
          <div className={`container tab-pane fade ${activeTab === "data-sfpca" ? "show active" : ""}`} id="data-sfpca">
            <div className="row mt-3">
              <p>
                Each user data, consisting in a horizontal partition of the input matrix (in which the rows are the data
                samples and the columns correspond to the features) must be locally stored as a single tab-separated
                file called
                <code> data.txt</code>.
              </p>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "data-sfrelate" ? "show active" : ""}`}
            id="data-sfrelate"
          >
            <div className="row mt-3">
              <div>
                Input to this workflow consists of the following files:
                <ul>
                  <li>
                    <code>all_chrs.[pgen|psam|pvar]</code> - Phased haplotype and metadata files encoding sample and
                    variant information in the standard{" "}
                    <a className="text-decoration-none" href="https://www.cog-genomics.org/plink/2.0/input#pgen">
                      PLINK2 genotype format
                    </a>
                    .
                  </li>
                  <li>
                    <code>chr[1-22].gmap.gz</code> - Gzipped genetic maps. The first line of the file contains{" "}
                    <code>pos\tchr\tcM</code>, and each following line contains the bp location, the chromosome ID and
                    the corresponding genetic location (separated by tabs). One can retrieve these files from{" "}
                    <a className="text-decoration-none" href="https://github.com/odelaneau/shapeit4/tree/master/maps">
                      shapeit4
                    </a>{" "}
                    or other public resources, but should be careful to make sure the genome build positions match the
                    ones in <code>haps/chr[1-22].pvar</code>.
                  </li>
                  <li>
                    <code>snpsForKING.txt</code> - This file lists the RSIDs, one on each line, on which the KING
                    estimator is computed. The RSIDs should be a subset of the variants in the .pvar file.
                  </li>
                  <li>
                    <code>chr[1-22].txt</code> - Allele frequency files. In the order of appearance in the{" "}
                    <code>all_chrs.pvar</code> file, each line in the file stores a floating point number denoting the
                    minor allele frequency of the base pair.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "data-securedti" ? "show active" : ""}`}
            id="data-securedti"
          >
            <div className="row mt-3">
              <div>
                Input to this workflow consists of the following files:
                <ul>
                  <li>
                    {/* TODO: Add files */}
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "data-sfskat" ? "show active" : ""}`}
            id="data-sfskat"
          >
            <div className="row mt-3">
              <div>
                SF-SKAT does not run data preparation itself. Before registering your data with sfkit, you must have
                already run <code>secure-rvas prepare</code> (from{" "}
                <a
                  className="text-decoration-none"
                  href="https://github.com/swanhong/secure-skat"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  secure-skat
                </a>
                ) locally to produce a <code>prepared/</code> directory: Cohort A runs{" "}
                <code>secure-rvas prepare --party 1</code> and shares the resulting{" "}
                <code>public_variants.tsv</code> with Cohort B, who then runs{" "}
                <code>secure-rvas prepare --party 2</code> with it. The absolute path you register with sfkit
                should be the directory that <i>contains</i> <code>prepared/</code> (i.e. the tool's{" "}
                <code>run_dir</code>). It must be writable, as the results are stored next to{" "}
                <code>prepared/</code> (in <code>secure/&lt;ancestry&gt;/maf&lt;threshold&gt;/</code>, once for each
                of the Global Max Minor Allele Frequencies), and it must contain, for every configured ancestry and
                chromosome:
                <ul>
                  <li>
                    <code>prepared/&lt;ancestry&gt;/chr&lt;chromosome&gt;/genes.txt</code> and{" "}
                    <code>block_sizes.txt</code> - the gene panel and per-gene variant counts for that chromosome.
                  </li>
                  <li>
                    <code>prepared/&lt;ancestry&gt;/chr&lt;chromosome&gt;/A/geno/</code> for whichever participant is
                    registered as Cohort A, or <code>B/geno/</code> and <code>B/private/</code> for whichever
                    participant is registered as Cohort B.
                  </li>
                  <li>
                    <code>A/{"{"}cov.txt,pheno.txt{"}"}</code> (or <code>B/...</code>), with one row per individual,
                    under the first configured chromosome only. Both files must have the same number of rows, and
                    as many columns as the Covariate Columns and Phenotype Columns in the Study Parameters.
                  </li>
                  <li>
                    <code>A/allele_counts.txt</code> (or <code>B/allele_counts.txt</code> and{" "}
                    <code>B/private_allele_counts.txt</code>), your cohort's allele counts per gene, and{" "}
                    <code>A/cohort_size.txt</code> (or <code>B/...</code>) under the first configured chromosome,
                    from which the Global Max Minor Allele Frequencies are applied. Data prepared by a secure-rvas
                    version without <code>global_max_maf</code> lacks them and must be prepared again.
                  </li>
                </ul>
                If the links that <code>secure-rvas prepare</code> writes from <code>prepared/</code> into{" "}
                <code>cache/prepared/</code> cannot be followed (e.g. because <code>run_dir</code> is mounted at
                another path inside Docker), sfkit reads <code>cache/prepared/</code> directly. The auxiliary
                participant (CP0) does not register any data.
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Config content */}
          <div
            className={`container tab-pane fade ${activeTab === "auto" ? "show active" : ""}`}
            id="auto"
          >
            <div className="row mt-3">
              <p>
                The sfkit portal will
                {onTerra ? " launch a Terra WDL workflow " : " set up the machine and run the study "}
                for you. This option is currently supported
                using the
                <a
                  className="text-decoration-none"
                  href="https://cloud.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  Google Cloud Platform (GCP)
                </a>.
                {onTerra ? " " : " You will need to give sfkit limited permissions to interact with your GCP project. "}
                You will be walked through the specifics of this process once you create a study
                and press <i>Configure Compute Environment</i> button.
              </p>
              <p>
                This is recommended for users who are not familiar with the command line and/or want to get started
                quickly.
              </p>
            </div>
          </div>
          <div
            className={`container tab-pane fade ${activeTab === "manual" ? "show active" : ""}`}
            id="manual"
          >
            <div className="row mt-3">
              <p>
                The{" "}
                <a
                  className="text-decoration-none"
                  href="https://sfkit.readthedocs.io/en/latest/tutorial.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  sfkit Command-Line Interface
                </a>{" "}
                will walk you through each step of the workflow so you can run the study on your own machine
                {onTerra ? ", either inside or outside of Terra" : ""}.
              </p>
              <p>
                This is recommended for users who are familiar with the command line and want to directly control their
                computing environment.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TabContent;
