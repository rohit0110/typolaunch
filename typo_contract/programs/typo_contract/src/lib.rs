use anchor_lang::prelude::*;

declare_id!("84bHrzfjY8CtLpT1d3rkfN8qDqy2rYCJiN2ZkfNSp85R");

#[program]
pub mod typo_contract {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
